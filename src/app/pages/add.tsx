'use client'

type Step3Props = {
  formData: {
    billing: 'monthly' | 'yearly'
    addons: string[]
  }
  setFormData: (data: any) => void
  onNext: () => void
  onBack: () => void
}

const addons = [
  {
    id: 'online-service',
    label: 'Online service',
    description: 'Access to multiplayer games',
    monthlyPrice: 1,
    yearlyPrice: 10,
  },
  {
    id: 'larger-storage',
    label: 'Larger storage',
    description: 'Extra 1TB of cloud save',
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
  {
    id: 'customizable-profile',
    label: 'Customizable profile',
    description: 'Custom theme on your profile',
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
]

export default function Addons({ formData, setFormData, onNext, onBack }: Step3Props) {
  const isYearly = formData.billing === 'yearly'

  const handleToggle = (addonId: string) => {
    const already = formData.addons.includes(addonId)
    const updated = already
      ? formData.addons.filter((a) => a !== addonId)
      : [...formData.addons, addonId]
    setFormData({ ...formData, addons: updated })
  }

  return (
    <div className="flex flex-col justify-between h-full w-full p-6 md:p-10">

   
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-blue-950 text-2xl md:text-3xl font-bold">Pick add-ons</h1>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Add-ons help enhance your gaming experience.
          </p>
        </div>

   
        <div className="flex flex-col gap-4">
          {addons.map((addon) => {
            const isChecked = formData.addons.includes(addon.id)

            return (
              <button
                key={addon.id}
                onClick={() => handleToggle(addon.id)}
                className={`
                  flex items-center gap-4 border-2 rounded-xl p-4 md:p-5
                  text-left w-full transition-colors cursor-pointer
                  ${isChecked
                    ? 'border-purple-600 bg-blue-50'
                    : 'border-gray-300 hover:border-purple-600'
                  }
                `}
              >
                <div className={`
                  w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0
                  transition-colors
                  ${isChecked
                    ? 'bg-purple-600 border-purple-600'
                    : 'bg-white border-purple-200'
                  }
                `}>
                  {isChecked && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">
                      <path
                        d="M1 6l3.5 3.5L11 2"
                        stroke="white"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <div className="flex flex-col flex-1">
                  <span className="text-blue-950 font-bold text-sm">{addon.label}</span>
                  <span className="text-gray-500 text-xs md:text-sm">{addon.description}</span>
                </div>
                <span className="text-purple-600 text-sm font-medium">
                  {isYearly
                    ? `+$${addon.yearlyPrice}/yr`
                    : `+$${addon.monthlyPrice}/mo`
                  }
                </span>

              </button>
            )
          })}
        </div>
      </div>
      <div className="flex justify-between items-center mt-8">
        <button
          onClick={onBack}
          className="text-gray-500 font-medium hover:text-blue-950 transition-colors text-sm md:text-base"
        >
          Go Back
        </button>
        <button
          onClick={onNext}
          className="bg-blue-950 text-white px-6 py-3 rounded-lg font-medium
            hover:bg-purple-600 transition-colors text-sm md:text-base"
        >
          Next Step
        </button>
      </div>

    </div>
  )
}