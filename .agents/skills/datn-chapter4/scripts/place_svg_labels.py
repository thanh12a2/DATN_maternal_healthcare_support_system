"""Place relationship labels in clear space beside PlantUML's SVG connectors."""

from __future__ import annotations
from dataclasses import dataclass
from itertools import combinations
from pathlib import Path
import argparse
import math
import re
import xml.etree.ElementTree as ET

SVG = "http://www.w3.org/2000/svg"
ET.register_namespace("", SVG)
NS = {"svg": SVG}
PAIR = re.compile(r"(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)")

@dataclass(frozen=True)
class Box:
    x: float
    y: float
    right: float
    bottom: float

    def overlaps(self, other: Box) -> bool:
        return (
            min(self.right, other.right) > max(self.x, other.x) + 0.5
            and min(self.bottom, other.bottom) > max(self.y, other.y) + 0.5
        )

    def padded(self, margin: float) -> Box:
        return Box(self.x-margin,self.y-margin,self.right+margin,self.bottom+margin)

@dataclass(frozen=True)
class Segment:
    a: tuple[float,float]
    b: tuple[float,float]

    @property
    def horizontal(self) -> bool:
        return abs(self.a[1]-self.b[1])<0.02

    @property
    def bounds(self) -> Box:
        return Box(min(self.a[0],self.b[0]),min(self.a[1],self.b[1]),max(self.a[0],self.b[0]),max(self.a[1],self.b[1]))

@dataclass(frozen=True)
class Label:
    node: ET.Element
    edge: tuple[Segment, ...]
    end: tuple[float, float] | None
    original: Box
    baseline: float

def rect(node: ET.Element) -> Box:
    x, y, width, height = (float(node.attrib[k]) for k in ("x","y","width","height"))
    return Box(x,y,x+width,y+height)

def text_box(node: ET.Element) -> Box:
    x,y=(float(node.attrib[k]) for k in ("x","y"))
    size=float(node.attrib.get("font-size","13"))
    content="".join(node.itertext())
    width=float(node.attrib.get("textLength",str(len(content)*size*0.6)))
    return Box(x,y-size*.82,x+width,y+size*.2)

def connector(path: ET.Element) -> tuple[Segment,...]:
    commands=re.findall(r"[A-Za-z]",path.attrib["d"])
    points=[(float(x),float(y)) for x,y in PAIR.findall(path.attrib["d"])]
    if not points or commands != ["M"]+["C"]*((len(points)-1)//3) or (len(points)-1)%3:
        raise ValueError(f'Unexpected connector geometry: {path.attrib["d"]}')
    parts=[]
    for i in range(0,len(points)-1,3):
        x,y=zip(*points[i:i+4])
        if max(x)-min(x)>0.02 and max(y)-min(y)>0.02:
            raise ValueError(f'Connector is not orthogonal: {path.attrib["d"]}')
        if math.dist(points[i],points[i+3])>0.02:
            parts.append(Segment(points[i],points[i+3]))
    return tuple(parts)

def options(label: Label):
    width=label.original.right-label.original.x
    height=label.original.bottom-label.original.y
    for seg in label.edge:
        s=seg.bounds
        if label.end is not None and label.end not in (seg.a,seg.b):
            continue
        if seg.horizontal:
            along=[label.original.x, s.x-width*.25,s.right-width*.75]
            along += [x-width*.5 for x in taps(s.x,s.right)]
            for x in along:
                for gap in (3,6,10,14,19,25,34):
                    for y in (s.y+gap,s.y-gap-height):
                        yield Box(x,y,x+width,y+height)
        else:
            along=[label.original.y, s.y,s.bottom-height]
            along += [y-height*.5 for y in taps(s.y,s.bottom)]
            for y in along:
                for gap in (3,6,10,14,19,25,34):
                    for x in (s.x+gap,s.x-gap-width):
                        yield Box(x,y,x+width,y+height)

def taps(start: float,end: float):
    steps=max(2,math.ceil((end-start)/8))
    return (start+(end-start)*i/steps for i in range(steps+1))

def distance_to_anchor(option: Box, label: Label):
    if label.end is None:
        return 0.0
    x,y=label.end
    return math.hypot(max(option.x-x,0,x-option.right),max(option.y-y,0,y-option.bottom))

def reposition(path: Path) -> int:
    doc=ET.parse(path,parser=ET.XMLParser(target=ET.TreeBuilder(insert_comments=True)))
    root=doc.getroot()
    w,h=(float(root.get(k,"0").removesuffix("px")) for k in ("width","height"))
    groups=root.findall(".//svg:g",NS)
    obstacles=[]
    labels=[]
    for group in groups:
        role=group.get("class","")
        if role=="entity":
            # ERD entity groups can include a colored header path. The first rectangle is the table's border.
            outline=group.find("svg:rect",NS)
            if outline is not None:
                obstacles.append(rect(outline).padded(1))
            continue
        if role=="cluster":
            obstacles.extend(text_box(t).padded(1.5) for t in group.findall("svg:text",NS))
            continue
        if not role.startswith("link"):
            continue
        shaft=group.find("svg:path",NS)
        if shaft is None:
            raise ValueError(f'Missing connector path in {group.get("id")}')
        segments=connector(shaft)
        if not segments:
            raise ValueError(f'Empty connector in {group.get("id")}')
        obstacles.extend(seg.bounds.padded(1.1) for seg in segments)
        for shape in group.findall("svg:polygon",NS):
            xs,ys=zip(*[(float(x),float(y)) for x,y in PAIR.findall(shape.attrib["points"])])
            obstacles.append(Box(min(xs),min(ys),max(xs),max(ys)).padded(.8))
        for shape in group.findall("svg:line",NS):
            a,b,c,d=(float(shape.attrib[k]) for k in ("x1","y1","x2","y2"))
            obstacles.append(Box(min(a,c),min(b,d),max(a,c),max(b,d)).padded(.75))
        for shape in group.findall("svg:ellipse",NS):
            a,b,c,d=(float(shape.attrib[k]) for k in ("cx","cy","rx","ry"))
            obstacles.append(Box(a-c,b-d,a+c,b+d).padded(.75))
        for text in group.findall("svg:text",NS):
            bbox=text_box(text)
            end=None
            if re.fullmatch(r"(?:\d+|\*)(?:\.\.(?:\d+|\*))?",text.text or ""):
                endpoints=segments[0].a,segments[-1].b
                center=(bbox.x+bbox.right)/2,(bbox.y+bbox.bottom)/2
                end=min(endpoints,key=lambda point:math.dist(center,point))
            labels.append(Label(text,segments,end,bbox,float(text.attrib["y"])-bbox.y))

    def available(box: Box):
        return (
            box.x>=2 and box.y>=2 and box.right<=w-2 and box.bottom<=h-2
            and not any(box.overlaps(other) for other in obstacles)
        )

    conflicts=set()
    for i, j in combinations(range(len(labels)),2):
        if labels[i].original.padded(1).overlaps(labels[j].original):
            conflicts.update((i,j))
    movable=[]
    fixed=[]
    for i,label in enumerate(labels):
        if i in conflicts or not available(label.original):
            movable.append(label)
        else:
            fixed.append(label.original.padded(1.5))

    static=tuple(obstacles)
    failures=[]
    for pending,reserved in ((movable,fixed),(labels,[])):
        obstacles[:]=[*static,*reserved]
        positions=[]
        for label in sorted(pending,key=lambda item:(item.end is None,-(item.original.right-item.original.x))):
            original=label.original
            candidates=(box for box in options(label) if available(box)
                        and (label.end is None or distance_to_anchor(box,label)<=44))
            placed=min(candidates,default=None,key=lambda box:
                math.hypot(box.x-original.x,box.y-original.y)+distance_to_anchor(box,label))
            if placed is None:
                failures.append("".join(label.node.itertext()))
                break
            positions.append((label,placed))
            obstacles.append(placed.padded(1.5))
        else:
            break
    else:
        raise ValueError(f'No room for label {failures[-1]!r} in {path.name}')
    moved=0
    for label,placed in positions:
        if label.original!=placed:
            label.node.set("x",f"{placed.x:.3f}")
            label.node.set("y",f"{placed.y+label.baseline:.3f}")
            moved+=1
    if moved:
        doc.write(path,encoding="utf-8")
    return moved

def main():
    parser=argparse.ArgumentParser(description="Reposition PlantUML Class and ERD labels to clear SVG connector paths.")
    parser.add_argument("svg",nargs="+",type=Path)
    args=parser.parse_args()
    failures=0
    for path in args.svg:
        try:
            count=reposition(path)
            print(f"{path.name}: {count} label(s) repositioned")
        except (ValueError,OSError,ET.ParseError) as exc:
            print(exc)
            failures+=1
    raise SystemExit(bool(failures))

if __name__=="__main__":
    main()
