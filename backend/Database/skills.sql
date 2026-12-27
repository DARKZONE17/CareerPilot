CREATE TABLE IF NOT EXISTS skills_certifications (
    ID UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    skills JSONB,
    certifications JSONB,
    insert_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
