'use client'

type Step4Props = {
  formData: {
    plan: string
    billing: 'monthly' | 'yearly'
    addons: string[]
  }
  onBack: () => void
  onConfirm: () => void
  goToStep2: () => void
}

const planDetails: Record<string, { label: string; monthlyPrice: number; yearlyPrice: number }> = {
  arcade:   { label: 'Arcade',   monthlyPrice: 9,  yearlyPrice: 90  },
  advanced: { label: 'Advanced', monthlyPrice: 12, yearlyPrice: 120 },
  pro:      { label: 'Pro',      monthlyPrice: 15, yearlyPrice: 150 },
}

const addonDetails: Record<string, { label: string; monthlyPrice: number; yearlyPrice: number }> = {
  'online-service':       { label: 'Online service',       monthlyPrice: 1, yearlyPrice: 10 },
  'larger-storage':       { label: 'Larger storage',       monthlyPrice: 2, yearlyPrice: 20 },
  'customizable-profile': { label: 'Customizable profile', monthlyPrice: 2, yearlyPrice: 20 },
}

export default function Conclusion({ formData, onBack, onConfirm, goToStep2 }: Step4Props) {
  const isYearly = formData.billing === 'yearly'
  const suffix = isYearly ? 'yr' : 'mo'
  const plan = planDetails[formData.plan]

  const planPrice = isYearly ? plan.yearlyPrice : plan.monthlyPrice

  const selectedAddons = formData.addons.map((id) => addonDetails[id])

  const addonsTotal = selectedAddons.reduce(
    (sum, addon) => sum + (isYearly ? addon.yearlyPrice : addon.monthlyPrice),
    0
  )

  const total = planPrice + addonsTotal

  return (
    <div className="flex flex-col justify-between h-full w-full p-6 md:p-10">

      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-blue-950 text-2xl md:text-3xl font-bold">Finishing up</h1>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Double-check everything looks OK before confirming.
          </p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 md:p-6 flex flex-col gap-4">

          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-blue-950 font-bold text-sm md:text-base">
                {plan.label} ({isYearly ? 'Yearly' : 'Monthly'})
              </span>
              <button
                onClick={goToStep2}
                className="text-gray-500 text-sm underline text-left hover:text-purple-600 transition-colors"
              >
                Change
              </button>
            </div>
            <span className="text-blue-950 font-bold text-sm md:text-base">
              ${planPrice}/{suffix}
            </span>
          </div>

          {selectedAddons.length > 0 && (
            <hr className="border-purple-200" />
          )}
          {selectedAddons.map((addon, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="text-gray-500 text-sm">{addon.label}</span>
              <span className="text-blue-950 text-sm">
                +${isYearly ? addon.yearlyPrice : addon.monthlyPrice}/{suffix}
              </span>
            </div>
          ))}

        </div>

        <div className="flex items-center justify-between px-4 md:px-6">
          <span className="text-gray-500 text-sm">
            Total (per {isYearly ? 'year' : 'month'})
          </span>
          <span className="text-purple-600 font-bold text-lg md:text-xl">
            +${total}/{suffix}
          </span>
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
          onClick={onConfirm}
          className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium
            hover:opacity-80 transition-opacity text-sm md:text-base"
        >
          Confirm
        </button>
      </div>

    </div>
  )
}