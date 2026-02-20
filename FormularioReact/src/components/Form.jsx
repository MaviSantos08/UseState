
import { useState } from "react"
import Button from "./button";
import '../components/Form.css'

const Form = () => {
    const [name, setName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [birthDate, setBirthDate] = useState("");
    const [country, setCountry] = useState("Brasil");
    const [bio, setBio] = useState("");
    const [role, setRole] = useState("admin");
    const [senha, setSenha] = useState("");
    const handleName = (e) => {
        setName(e.target.value);
    }
    const handleLastName = (e) => {
    setLastName(e.target.value);
}
    const handleEmail = (e) => {
        setEmail(e.target.value);
    }

   const handleBirthDate = (e) => {
    setBirthDate(e.target.value);
}
   const handleCountry = (e) => {
    setCountry(e.target.value);
}

    const handleBio = (e) => {
        setBio(e.target.value);
    }
     const handleSenha = (e) => {
        setSenha(e.target.value);
    }
    
    const [termsAccepted, setTermsAccepted] = useState(false);
    const handleSubmit = (e) => {
        e.preventDefault();

        setName("");
        setLastName ("");
        setEmail("");
        setBirthDate ("");
        setCountry ("");
        setBio("");
        setRole("");
        setSenha("");
    }

    return (
        <div>
               {/* 1 - Criando Form */}
                <form onSubmit={handleSubmit}>
                <div>
                    {/* 2 - Criando os labels e Inputs*/}
                    <label htmlFor="name">Nome</label>
                    <input type="text" name="name" placeholder="Digite o seu nome: " onChange={handleName} value={name} />

                   {/* sobrenome */}
                    <label htmlFor="name">Sobrenome</label>
                    <input type="text" name="lastname" placeholder="Digite o seu sobrenome: " onChange={handleLastName} value={lastName} />


                    {/* 3 - Label envolvendo inputs */}
                    <label>
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" placeholder="Digite o seu email: " onChange={handleEmail} value={email} />
                    </label>

                    {/* idade */}
                     <label>
                        <label htmlFor="birthdate">Idade</label>
                        <input type="date" name="birthdate" placeholder="Digite a sua data de nascimento: " onChange={handleBirthDate} value={birthDate} />
                    </label>

                    {/* país */}
                <label htmlFor="country">País</label>
              <select
                 name="country"
                 value={country}
                 onChange={handleCountry}
                 >
              <option value="Brasil">Brasil</option>
              <option value="Estados Unidos">Estados Unidos</option>
              <option value="Portugal">Portugal</option>
              </select>

                </div>

                <label>
                    <span>Bio: </span>
                    <textarea name="bio" placeholder="Descrição do Usuário" onChange={handleBio} value={bio}>
                    </textarea>
                </label>

                <label>
                    <span>Função no sistema: </span>
                    <select name="role" onChange={(e) => setRole(e.target.value)} value={role}>
                        <option value="user">Usuário</option>
                        <option value="editor">Editar</option>
                        <option value="admin">Admin</option>
                    </select>
                </label>
                 <label>
                        <label htmlFor="senha">Senha:</label>
                        <input type="password" name="senha" placeholder="Digite a sua senha: " onChange={handleSenha} value={senha} />
                    </label>
                <input type="checkbox"  onChange={(e) => setTermsAccepted(e.target.checked)}/>Aceito os termos
                <button type="submit" disabled={!termsAccepted}>Enviar</button>
             <Button/>
            </form>
        </div>
    )
}

export default Form