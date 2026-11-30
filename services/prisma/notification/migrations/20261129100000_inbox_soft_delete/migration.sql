ALTER TABLE notifications ADD COLUMN deleted_at TIMESTAMPTZ(6);

CREATE OR REPLACE FUNCTION personal_inbox_signal() RETURNS trigger AS $$
BEGIN
  IF TG_OP = 'INSERT' OR NEW.read_at IS DISTINCT FROM OLD.read_at OR NEW.deleted_at IS DISTINCT FROM OLD.deleted_at THEN
    INSERT INTO personal_inbox_signal_outbox(recipient_account_id) VALUES (NEW.recipient_account_id);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER personal_inbox_signal_changed ON notifications;
CREATE TRIGGER personal_inbox_signal_changed AFTER INSERT OR UPDATE OF read_at, deleted_at ON notifications
FOR EACH ROW EXECUTE FUNCTION personal_inbox_signal();
