type SidebarProps = {
  currentStep: number
}

const steps = [
  { number: 1, label: 'YOUR INFO' },
  { number: 2, label: 'SELECT PLAN' },
  { number: 3, label: 'ADD-ONS' },
  { number: 4, label: 'SUMMARY' },
]

export default function Sidebar({ currentStep }: SidebarProps) {
  return (
    <div
      className="
        w-full h-[172px] md:w-[274px] md:min-h-[568px] md:h-full
        rounded-xl bg-no-repeat bg-cover bg-center flex-shrink-0
      "
      style={{ backgroundImage: "url('/images/desktop.svg')" }}
    >
    
      <div className="
        flex flex-row justify-center gap-4 pt-8 px-4
        md:flex-col md:justify-start md:gap-8 md:pt-8 md:px-8
      ">
        {steps.map((step) => (
          <div key={step.number} className="flex items-center gap-3">

         
            <div className={`
              w-9 h-9 rounded-full border-2 flex-shrink-0
              flex items-center justify-center font-bold text-sm
              ${currentStep === step.number
                ? 'bg-blue-200 border-blue-200 text-blue-950'
                : 'bg-transparent border-white text-white'
              }
            `}>
              {step.number}
            </div>

       
            <div className="hidden md:flex flex-col">
              <span className="text-white/60 text-xs tracking-widest">
                STEP {step.number}
              </span>
              <span className="text-white font-bold text-sm tracking-widest">
                {step.label}
              </span>
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}