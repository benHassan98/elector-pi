CREATE DATABASE electro_pi;
\c electro_pi;
BEGIN;

CREATE TYPE user_role AS ENUM ('ADMIN', 'MEMBER');
CREATE TYPE project_status AS ENUM ('ACTIVE', 'DONE');
CREATE TYPE task_status AS ENUM ('PENDING', 'IN_PROGRESS', 'DONE');
CREATE TYPE priority_status AS ENUM ('HIGH', 'MID', 'LOW');

CREATE TABLE IF NOT EXISTS users(
  id integer primary key GENERATED ALWAYS AS IDENTITY,
  name varchar(100),
  role user_role default 'MEMBER',
  email varchar(100) unique,
  password varchar(250)
);
CREATE TABLE IF NOT EXISTS projects(
  id integer primary key GENERATED ALWAYS AS IDENTITY,
  title varchar(30),
  description text,
  status project_status default 'ACTIVE',
  user_id integer not null,
  foreign key(user_id) references users(id) on delete cascade
);
CREATE TABLE IF NOT EXISTS tasks(
  id integer primary key GENERATED ALWAYS AS IDENTITY,
  title varchar(30),
  description text,
  priority priority_status,
  status task_status,
  due_date varchar(10),
  project_id integer not null,
  foreign key(project_id) references projects(id) on delete cascade
);
COMMIT;
