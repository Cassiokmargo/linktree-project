import { useEffect, useState, type FormEvent } from 'react'
import Header from '../../components/Header'
import Input from '../../components/Input'
import { db } from '../../services/firebaseConnection'
import { setDoc, doc, getDoc } from 'firebase/firestore'
import { toast } from 'react-toastify'


const Networks = () => {
  const [instagram, setInstagram] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [github, setGithub] = useState('');

  useEffect(() => {
    function loadLinks() {
      const docRef = doc(db, "social", "link")
      getDoc(docRef)
      .then((snapshot) => {
        if(snapshot.data() !== undefined) {
          setInstagram(snapshot.data()?.instagram)
          setLinkedin(snapshot.data()?.linkedin)
          setGithub(snapshot.data()?.github)
        }
      })  
    }

    loadLinks();
  }, [])

  function handleRegister(e: FormEvent) {
    e.preventDefault();

    setDoc(doc(db, 'social', "link"), {
      instagram: instagram,
      linkedin: linkedin,
      github: github
    })
    .then(() => {
      console.log("Cadastro concluído")
      toast.success("Cadastro concluído!")
    })

    .catch((error) => {
      console.log("Erro ao cadastrar link no banco " + error)
      toast.error("Erro ao cadastrar link no banco!")
    })
  }

  return (
    <div className='flex items-center flex-col min-h-screen pb-7 px-2'>
      <Header/>

      <h1 className='text-white text-2xl font-medium mt-8 mb-4'>Minhas redes sociais</h1>

      <form className='flex flex-col max-w-xl w-full' onSubmit={handleRegister}>
        <label className='text-white font-medium mt-2 mb-2'>Link do Instagram</label>
        <Input
          type='url'
          placeholder='Digite a url do Instagram'
          value={instagram}
          onChange={ (e) => setInstagram(e.target.value) }
        />

        <label className='text-white font-medium mt-2 mb-2'>Link do Linkedin</label>
        <Input
          type='url'
          placeholder='Digite a url do linkedin'
          value={linkedin}
          onChange={ (e) => setLinkedin(e.target.value) }
        />

        <label className='text-white font-medium mt-2 mb-2'>Link do Github</label>
        <Input
          type='url'
          placeholder='Digite a url do Github'
          value={github}
          onChange={ (e) => setGithub(e.target.value) }
        />

        <button 
          className='text-white bg-blue-600 h-9 rounded-md items-center justify-center flex mb-7 font-medium cursor-pointer hover:bg-blue-700 transition-all'
          type='submit'>
            Salvar links
          </button>
  
      </form>
    
    </div>
  )
}

export default Networks