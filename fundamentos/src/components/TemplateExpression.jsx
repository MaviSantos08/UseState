// atalho para criar o projeto: rafce

const nome = "Mavi"

//smepre q ver
const dados = {
    idade: 24,
    trabalho: "programa"
}

const skills =["React", "c#", "JS", "HTML"];

const projects = [
   { name: "Portfólio", tech: "React = CSS", status: "Finalizado"},
   { name: "Lista de tarefa", tech: "Javascript", status: "Finalizado"},
];

const TemplateExpression = () => {
  return (
    <div>
      <p>A soma é {2+2}</p>
      <h3>Seu nome é: {nome} </h3> <p>
        Sua idade é {dados.idade}
      </p>
      {/* Usando o Lenght que informa quantos itens tem */}
      <p>Voce tem {skills.length} habilidades </p>

      <h4>habilidades </h4>
      <ul>
        {skills.map((skill) => (
            <li key={skill}>{skill}</li>
        ))}
      </ul>

      <h4>Projetos</h4>
      <ul>
        {projects.map((project) =>(
            <li key={project.name}>
               {project.name} - {project.tech} - {project.status}
            </li>
        ))}
      </ul>
     
      
    </div>
  )
}

export default TemplateExpression