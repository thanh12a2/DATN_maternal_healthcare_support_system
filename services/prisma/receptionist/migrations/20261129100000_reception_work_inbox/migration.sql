CREATE TABLE reception_work_inbox (
  account_id UUID PRIMARY KEY,
  read_before TIMESTAMPTZ(6),
  hidden_before TIMESTAMPTZ(6)
);
