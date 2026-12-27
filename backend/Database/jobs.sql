CREATE TABLE Jobs_Info (
    job_id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255),
    company VARCHAR(255),
    location VARCHAR(255),
    country VARCHAR(10),
    work_model VARCHAR(50),
    is_remote BOOLEAN,
    employment_type VARCHAR(100),
    description TEXT,
    created_at BIGINT,
    last_seen_date BIGINT,
    posted_at TIMESTAMP,
    apply_url TEXT,
    url TEXT,
    skill TEXT,
    minimum_qualification TEXT,
    source_portal TEXT,
    salary_min INT,
    salary_max INT
);




select count(*) from jobs_info

select * from jobs_info


drop table jobs_info
