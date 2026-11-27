import './Skills.css';

const SKILLS = [
  { name: 'PHP', tag: 'Backend', category: 'Server-side Scripting' },
  { name: 'Laravel', tag: 'Framework', category: 'MVC Web Framework' },
  { name: 'MySQL', tag: 'Database', category: 'Relational DBMS' },
  { name: 'SQL', tag: 'Query', category: 'Data Manipulation' },
  { name: 'Database Design', tag: 'ERD', category: 'Schema & Normalization' },
  { name: 'HTML', tag: 'Markup', category: 'Semantic Structure' },
  { name: 'CSS', tag: 'Styling', category: 'Responsive Layout' },
  { name: 'JavaScript', tag: 'Frontend', category: 'Interactive Logic' },
  { name: 'Git', tag: 'VCS', category: 'Version Control' },
  { name: 'GitHub', tag: 'Collab', category: 'Repository & Workflow' },
];

export default function Skills() {
  return (
    <section id="skills" className="section-block reveal">
      <div className="section-header">
        <h2 className="section-title">Teknologi & Keahlian Utama</h2>
        <p className="section-subtitle">
          Kombinasi keahlian pengembangan web dan manajemen basis data yang saya
          gunakan dalam membangun sistem informasi.
        </p>
      </div>

      <div className="skills-grid">
        {SKILLS.map((skill) => (
          <article key={skill.name} className="skill-card">
            <span className="skill-badge">{skill.tag}</span>
            <h3 className="skill-name">{skill.name}</h3>
            <p className="skill-category">{skill.category}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
