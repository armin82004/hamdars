create table categories (
  id serial primary key,
  name text not null unique
);

insert into categories (name) values
  ('کتاب درسی'), ('جزوه'), ('لوازم مهندسی'), ('دیجیتال'), ('خوابگاه');

create table listings (
  id integer generated always as identity primary key,
  user_id text not null references "user"(id) on delete cascade,
  category_id integer not null references categories(id),
  title text not null,
  description text not null,
  price bigint not null check (price >= 0),
  contact text not null,
  address text not null default '',
  lat double precision,
  lng double precision,
  sold_at timestamptz,
  created_at timestamptz not null default now()
);

create index on listings (created_at desc);

create table listing_images (
  id integer generated always as identity primary key,
  listing_id integer not null references listings(id) on delete cascade,
  url text not null
);

create index on listing_images (listing_id);

create table reports (
  id integer generated always as identity primary key,
  listing_id integer not null references listings(id) on delete cascade,
  user_id text not null references "user"(id) on delete cascade,
  reason text not null,
  created_at timestamptz not null default now(),
  unique (listing_id, user_id)
);

create table favorites (
  user_id text not null references "user"(id) on delete cascade,
  listing_id integer not null references listings(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, listing_id)
);