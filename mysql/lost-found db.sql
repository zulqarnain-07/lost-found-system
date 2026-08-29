create database lostnfound;
use lostnfound;

create table users (
userid int primary key auto_increment,
name varchar(100),
email varchar(100) unique not null,
phone varchar(15),
cnic varchar(15) unique,
address varchar(100),
status varchar(20) default 'active'
);
alter table users
change location address varchar(100);


ALTER TABLE users
ADD role VARCHAR(20) DEFAULT 'user';
UPDATE users
SET role = 'admin'
WHERE email = 'thatshigh78@gmail.com';

select * from users;

alter table users 
add password varchar(255) not null ;


create table lostitems (
    lostid int auto_increment primary key,
    userid int,
    title varchar(100) not null,
    description varchar(255),
    category varchar(50),
    color varchar(50),
    location varchar(100),
    datelost date,
    status varchar(20),

    foreign key (userid) references users(userid)
);

create table founditems (
    foundid int auto_increment primary key,
    userid int,
    title varchar(100) not null,
    description varchar(255),
    category varchar(50),
    color varchar(50),
    location varchar(100),
    datefound date,
    status varchar(20),

    foreign key (userid) references users(userid)
);

alter table founditems add fulltext(title, description);
alter table lostitems add fulltext(title, description);
ALTER TABLE lostitems ADD is_deleted BOOLEAN DEFAULT 0;
ALTER TABLE founditems ADD is_deleted BOOLEAN DEFAULT 0;

create table matches (
    matchid int auto_increment primary key,
    lostid int,
    foundid int,
    matchscore decimal(5,2),
    matchedon date,

    foreign key (lostid) references lostitems(lostid),
    foreign key (foundid) references founditems(foundid)
);

create table claims (
    claimid int auto_increment primary key,
    lostid int,
    foundid int,
    userid int,
    status varchar(20),

    foreign key (lostid) references lostitems(lostid),
    foreign key (foundid) references founditems(foundid),
    foreign key (userid) references users(userid)
);
ALTER TABLE claims
MODIFY lostid INT NULL;

SHOW CREATE TABLE claims;
ALTER TABLE claims
DROP FOREIGN KEY claims_ibfk_1;

ALTER TABLE claims
ADD CONSTRAINT fk_claims_lost
FOREIGN KEY (lostid)
REFERENCES lostitems(lostid)
ON DELETE SET NULL;



show tables;

describe users;
/*----------- dummy data insertion ----------------*/
insert into users(name,email,phone,cnic,address) values
('Zulqarnain','thatshigh78@gmail.com','123456789','11111111111111','block f main street'),
('Ahmed', 'ahmed@gmail.com', '03007654321', '12345-7654321-2', 'Lahore'),
('Sara', 'sara@gmail.com', '03001112222', '12345-1111222-3', 'Islamabad');
update users
set password = '123456'
where password is null or password = ''
and userid > 0;

insert into lostitems (userid, title, description, category, color, location, datelost, status) values
(1, 'Wallet', 'Black leather wallet', 'Accessories', 'Black', 'Karachi', '2026-04-10', 'open'),
(2, 'Mobile', 'Samsung phone', 'Electronics', 'Blue', 'Lahore', '2026-04-12', 'open');

insert into founditems (userid, title, description, category, color, location, datefound, status) values
(3, 'Wallet', 'Found black wallet near park', 'Accessories', 'Black', 'Karachi', '2026-04-11', 'available'),
(1, 'Mobile', 'Found phone in bus', 'Electronics', 'Blue', 'Lahore', '2026-04-13', 'available');

insert into matches (lostid, foundid, matchscore, matchedon) values
(1, 1, 90.5, '2026-04-12'),
(2, 2, 85.0, '2026-04-14');

insert into claims (lostid, foundid, userid, status) values
(1, 1, 1, 'pending'),
(2, 2, 2, 'pending');

select * from users;
select * from lostitems;
/*------------------- logic queries -----------------*/

/*match lost , found items*/

-- 1 Top matching items for each lost item
select * from
(select 
    l.lostid,
    f.foundid,
    l.title as lost_item,
    f.title as found_item,

    (
       (
    case when l.category = f.category then 40 else 0 end +

    case when abs(datediff(l.datelost, f.datefound)) <= 5 then 40 else 0 end +

    case when l.color like concat('%', f.color, '%') 
          or f.color like concat('%', l.color, '%') 
    then 30 else 0 end +

    case 
        when l.title like concat('%', f.title, '%') 
          or f.title like concat('%', l.title, '%') 
        then 15 else 0 
    end
)

    ) as score

from lostitems l
join founditems f ) as ranked
where score >= 90
order by score desc;

-- 2 Items that have NO matches
select l.*
from lostitems l
left join founditems f
on l.category = f.category
where f.foundid is null;

-- 3 Found items that were never claimed
select f.*
from founditems f
left join claims c
on f.foundid = c.foundid
where c.claimid is null;

-- 4 recent lost itmes
select *
from lostitems
where datelost >= date_sub(curdate(), interval 7 day);

-- 5 Category-wise loss report
select category  , count(*) as total
from lostitems
group by category
order by total desc;

-- 6 Most active users
select userid , count(*) as total_reports
from lostitems
group by userid
order by total_reports desc;

-- 7 items matched but not claimed yet
select m.*
from matches m
left join claims c
on m.lostid = c.lostid and m.foundid = c.foundid
where c.claimid is null;

-- 8 user activity summary
select 
    u.userid,
    u.name,
    count(distinct l.lostid) as lost_count,
    count(distinct f.foundid) as found_count
from users u
left join lostitems l on u.userid = l.userid
left join founditems f on u.userid = f.userid
group by u.userid, u.name;


describe lostitems;
describe users;
describe founditems;
SELECT * FROM founditems;
select * from lostitems;
select * from users;



SELECT COUNT(*) AS count FROM lostitems WHERE is_deleted = 0;

DELETE FROM claims WHERE foundid IS NOT NULL;
DELETE FROM matches WHERE foundid IS NOT NULL;
delete from founditems;
truncate table founditems;
delete from lostitems;
delete from users;
SET SQL_SAFE_UPDATES = 0;

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE users;
TRUNCATE TABLE matches;
TRUNCATE TABLE claims;
TRUNCATE TABLE founditems;
TRUNCATE TABLE lostitems;

SET FOREIGN_KEY_CHECKS = 1;