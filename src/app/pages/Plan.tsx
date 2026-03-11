'use client'

import { useState } from 'react'

type Step2Props = {
  formData: {
    plan: string
    billing: 'monthly' | 'yearly'
  }
  setFormData: (data: any) => void
  onNext: () => void
  onBack: () => void
}

const plans = [
  {
    id: 'arcade',
    label: 'Arcade',
    monthlyPrice: 9,
    yearlyPrice: 90,
    icon: "/images/arcade.svg",
  },
  {
    id: 'advanced',
    label: 'Advanced',
    monthlyPrice: 12,
    yearlyPrice: 120,
    icon: "/images/advanced.svg",
  },
  {
    id: 'pro',
    label: 'Pro',
    monthlyPrice: 15,
    yearlyPrice: 150,
    icon: "/images/pro.svg",
  },
]

export default function Plan({ formData, setFormData, onNext, onBack }: Step2Props) {
  const [error, setError] = useState('')

  const isYearly = formData.billing === 'yearly'

  const handlePlanSelect = (planId: string) => {
    setFormData({ ...formData, plan: planId })
    setError('')
  }

  const handleToggle = () => {
    setFormData({
      ...formData,
      billing: isYearly ? 'monthly' : 'yearly',
    })
  }

  const handleNext = () => {
    if (!formData.plan) {
      setError('Please select a plan')
      return
    }
    onNext()
  }

  return (
    <div className="flex flex-col justify-between h-full w-full p-6 md:p-10">

  
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-blue-950 text-2xl md:text-3xl font-bold">Select your plan</h1>
          <p className="text-grey-500 mt-2 text-sm md:text-base">
            You have the option of monthly or yearly billing.
          </p>
        </div>

 
        <div className="flex flex-col md:flex-row gap-4">
          {plans.map((plan) => (
            <button
              key={plan.id}
              onClick={() => handlePlanSelect(plan.id)}
              className={`
                flex md:flex-col items-start gap-4 md:gap-10
                border-2 rounded-xl p-4 md:p-5 text-left w-full
                transition-colors cursor-pointer
                ${formData.plan === plan.id
                  ? 'border-purple-600 bg-blue-50'
                  : 'border-gray-300 hover:border-purple-600'
                }
              `}
            >
         
              <img src={plan.icon} alt={plan.label} className="w-10 h-10" />

          
              <div className="flex flex-col">
                <span className="text-blue-950 font-bold text-sm">{plan.label}</span>
                <span className="text-gray-300 text-sm">
                  {isYearly
                    ? `$${plan.yearlyPrice}/yr`
                    : `$${plan.monthlyPrice}/mo`
                  }
                </span>
                {isYearly && (
                  <span className="text-blue-950 text-xs font-medium mt-1">
                    2 months free
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="flex items-center justify-center gap-6 bg-blue-50 rounded-xl py-4">
          <span className={`text-sm font-bold ${!isYearly ? 'text-blue-950' : 'text-grey-500'}`}>
            Monthly
          </span>

   
          <button
            onClick={handleToggle}
            className={`
              relative w-12 h-6 rounded-full transition-colors
              ${isYearly ? 'bg-blue-950' : 'bg-blue-950'}
            `}
          >
            <span className={`
              absolute top-1 w-4 h-4 bg-white rounded-full transition-all
              ${isYearly ? 'left-7' : 'left-1'}
            `}/>
          </button>

          <span className={`text-sm font-bold ${isYearly ? 'text-blue-950' : 'text-grey-500'}`}>
            Yearly
          </span>
        </div>

      </div>


      <div className="flex justify-between items-center mt-8">
        <button
          onClick={onBack}
          className="text-grey-500 font-medium hover:text-blue-950 transition-colors text-sm md:text-base"
        >
          Go Back
        </button>
        <button
          onClick={handleNext}
          className="bg-blue-950 text-white px-6 py-3 rounded-lg font-medium
            hover:bg-purple-600 transition-colors text-sm md:text-base"
        >
          Next Step
        </button>
      </div>

    </div>
  )
}