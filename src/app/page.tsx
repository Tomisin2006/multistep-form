'use client'
import {useState} from 'react'
import Sidebar from './components/Sidebar'
import PersonalInfo from './pages/Personalinfo'
import Plan from './pages/Plan'
import Addons from './pages/add'
import Conclusion from './pages/Conclusion'
import Step5 from './pages/Final'
type FormData = {
  name:string,
  email:string,
  phone:string
  plan: 'arcade' | 'advanced' | 'pro' | ''
  billing: 'monthly' | 'yearly'
  addons: string[]
}

export default function Home(){
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    plan: '',
    billing: 'monthly',
    addons: []
  })

return(
  <main className='min-h-screen bg-blue-50 flex items-center justify-center p-4'>
   <div className='bg-white rounded-2xl shadow-lg flex flex-col md:flex-row w-full max-w-[900px] md:min-h-[568px] p-4 gap-4'>
    <Sidebar currentStep={currentStep} />
      <div className='flex-1'>

 {currentStep === 1 && (
    <PersonalInfo
      formData={formData}
      setFormData={setFormData}
      onNext={() => setCurrentStep(2)}
    />
  )}
  {currentStep === 2 && (
    <Plan
      formData={formData}
      setFormData={setFormData}
      onNext={() => setCurrentStep(3)}
      onBack={() => setCurrentStep(1)}
    />
  )}
  {currentStep === 3 && (
    <Addons 
    formData={formData}
    setFormData = {setFormData}
    onNext={() => setCurrentStep(4)}  
    onBack={() => setCurrentStep(2)}
    />
  )}
  {currentStep === 4 && (
  <Conclusion
    formData={formData}
    onBack={() => setCurrentStep(3)}
    onConfirm={() => setCurrentStep(5)}
    goToStep2={() => setCurrentStep(2)}
  />
)}
{currentStep === 5 && <Step5 />}
      
      </div>
    </div>
  </main>
)
}