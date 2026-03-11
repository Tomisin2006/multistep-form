import { useState } from "react"
type Step1Props = {
  formData: {
    name: string
    email: string
    phone: string
  }
  setFormData: (data: any) => void
  onNext: () => void
}

export default function PersonalInfo({ formData, setFormData, onNext }: Step1Props) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()){ newErrors.name = "This field is required"}
    if(!formData.email.trim()){newErrors.email = "This field is required"}
   else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = "Invalid email address"
   }
    if(!formData.phone.trim()){newErrors.phone= "This field is required"
      }
    return newErrors
    }

  const handleNext = () => {
  const newErrors = validate()
  const hasErrors = Object.keys(newErrors).length > 0

  if (hasErrors) {
    setErrors(newErrors)
    return
  }

  onNext()
}

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
    if (errors[field]) setErrors({ ...errors, [field]: '' })
  }

  return (
    <div className="flex flex-col justify-between h-full w-full p-6 md:p-10">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-blue-950 text-2xl md:text-3xl font-bold">Personal info</h1>
          <p className="text-gray-400 mt-2 text-sm md:text-base">
            Please provide your name, email address, and phone number.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex justify-between">
              <label className="text-blue-950 text-sm font-medium">Name</label>
              {errors.name && (
                <span className="text-red-500 text-sm font-medium">{errors.name}</span>
              )}
            </div>
            <input
              type="text"
              placeholder="e.g. Oduniyi Tomisin"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={`
                border rounded-lg px-4 py-3 text-blue-950 text-sm outline-none
                placeholder:text-gray-400 font-medium
                focus:border-purple-600 transition-colors
                ${errors.name ? 'border-red-500' : 'border-gray-300'}
              `}
            />
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between">
              <label className="text-blue-950 text-sm font-medium">Email Address</label>
              {errors.email && (
                <span className="text-red-500 text-sm font-medium">{errors.email}</span>
              )}
            </div>
            <input
              type="email"
              placeholder="e.g. tomisinoduniyi@gmail.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={`
                border rounded-lg px-4 py-3 text-blue-950 text-sm outline-none
                placeholder:text-gray-400 font-medium
                focus:border-[#483EFF] transition-colors
                ${errors.email ? 'border-red-500' : 'border-gray-300'}
              `}
            />
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between">
              <label className="text-blue-950 text-sm font-medium">Phone Number</label>
              {errors.phone && (
                <span className="text-red-500 text-sm font-medium">{errors.phone}</span>
              )}
            </div>
            <input
              type="tel"
              placeholder="e.g. +234 817 380 9100"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className={`
                border rounded-lg px-4 py-3 text-blue-950 text-sm outline-none
                placeholder:text-gray-400 font-medium
                focus:border-purple-600 transition-colors
                ${errors.phone ? 'border-red-500' : 'border-gray-300'}
              `}
            />
          </div>

        </div>
      </div>
      <div className="flex justify-end mt-8">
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