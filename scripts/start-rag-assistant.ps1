param(
    [string]$RagRoot = 'D:\rag-phu-san-chatbot',
    [switch]$Restart
)
$ErrorActionPreference = 'Stop'
$RagRoot = (Resolve-Path -LiteralPath $RagRoot).Path
$python = Join-Path $RagRoot '.venv\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $python)) { throw "Missing Python environment: $python" }
if (-not (Test-Path -LiteralPath (Join-Path $RagRoot 'web_app.py'))) { throw 'Missing web_app.py' }
$runtimeDirectory = Join-Path $RagRoot 'data\private'
New-Item -ItemType Directory -Force -Path $runtimeDirectory | Out-Null
$statePath = Join-Path $runtimeDirectory 'local-api.json'
$healthUrl = 'http://127.0.0.1:8000/api/health'
$listener = Get-NetTCPConnection -State Listen -LocalPort 8000 -ErrorAction SilentlyContinue |
    Select-Object -First 1
$running = if ($listener) {
    Get-Process -Id $listener.OwningProcess -ErrorAction SilentlyContinue
}
if ($running) {
    $state = if (Test-Path -LiteralPath $statePath) {
        Get-Content -LiteralPath $statePath -Raw | ConvertFrom-Json
    }
    if ($running.Id -ne $state.processId -or
        $running.StartTime.ToUniversalTime().ToString('o') -ne $state.started) {
        throw 'Port 8000 is occupied by a process outside this launcher. Stop that process before starting RAG here.'
    }
    if (-not $Restart) {
        Write-Output 'The local RAG API is already started. Use -Restart to load updated source code.'
        exit 0
    }
}

$collectionUrl = 'http://127.0.0.1:6333/collections/chunks'
$collection = $null
try { $collection = Invoke-RestMethod $collectionUrl -TimeoutSec 3 } catch { }
if (-not $collection) {
    $storage = Join-Path $RagRoot 'data\vector_db\qdrant'
    $containers = @(docker ps -a --format '{{.Names}}')
    if ($LASTEXITCODE -ne 0) { throw 'Docker Desktop is unavailable.' }
    $container = foreach ($name in @('qdrant', 'rag-phu-san-qdrant')) {
        if ($name -notin $containers) { continue }
        $mounts = docker inspect --format '{{json .Mounts}}' $name | ConvertFrom-Json
        if ($mounts | Where-Object {
            $_.Destination -eq '/qdrant/storage' -and
            $_.Source.Replace('/', '\') -eq $storage
        }) { $name; break }
    }
    if ($container) {
        docker start $container | Out-Null
    } else {
        docker compose --project-directory $RagRoot -f (Join-Path $RagRoot 'compose.qdrant.yml') up -d
    }
    if ($LASTEXITCODE -ne 0) { throw 'Qdrant could not be started.' }
    for ($attempt = 0; $attempt -lt 30 -and -not $collection; $attempt++) {
        try { $collection = Invoke-RestMethod $collectionUrl -TimeoutSec 2 } catch { Start-Sleep -Seconds 1 }
    }
}
if (-not $collection -or $collection.result.points_count -lt 1) {
    throw 'The local Qdrant chunks collection is unavailable or empty.'
}

if ($running) {
    Stop-Process -Id $running.Id
    Wait-Process -Id $running.Id -ErrorAction SilentlyContinue
}
$env:RAG_TRACE_CAPTURE_CONTEXT = 'false'
$process = Start-Process -FilePath $python -ArgumentList @('-u', '-m', 'uvicorn', 'web_app:app', '--host', '0.0.0.0', '--port', '8000') -WorkingDirectory $RagRoot `
    -WindowStyle Hidden -PassThru `
    -RedirectStandardOutput (Join-Path $runtimeDirectory 'api.stdout.log') `
    -RedirectStandardError (Join-Path $runtimeDirectory 'api.stderr.log')
for ($attempt = 0; $attempt -lt 90; $attempt++) {
    if ($process.HasExited) { throw "RAG API exited. Check logs in $runtimeDirectory" }
    $health = $null
    try {
        $health = Invoke-RestMethod $healthUrl -TimeoutSec 2
    } catch { }
    if ($health.startup_state -eq 'ready') {
        $listener = Get-NetTCPConnection -State Listen -LocalPort 8000 | Select-Object -First 1
        $worker = Get-Process -Id $listener.OwningProcess
        @{
            processId = $worker.Id
            started = $worker.StartTime.ToUniversalTime().ToString('o')
        } | ConvertTo-Json | Set-Content -LiteralPath $statePath -Encoding UTF8
        Write-Output "Started RAG from $RagRoot. Health: $healthUrl"
        exit 0
    }
    if ($health.startup_state -eq 'degraded_safety_only') {
        throw "RAG warm-up failed. Check logs in $runtimeDirectory"
    }
    Start-Sleep -Seconds 1
}
throw "RAG API did not become ready. Check logs in $runtimeDirectory"
