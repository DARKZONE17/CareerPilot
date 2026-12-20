CREATE TABLE work_experience (
    ID UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID DEFAULT gen_random_uuid(),
    company VARCHAR(255),
    current_job_profile VARCHAR(255),
    experience DECIMAL(4,1),
    responsibilities TEXT,
    projects_worked JSONB,
    insert_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


select * from work_experience

DROP TABLE work_experience