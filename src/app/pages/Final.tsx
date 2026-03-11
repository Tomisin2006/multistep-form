export default function Step5() {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-6 md:p-10 text-center">

   
      <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#F9818E] to-[#FF9F8D] flex items-center justify-center mb-8">
        <img
          src="/images/thankyou.svg"
          alt="Thank you icon"
          className="w-16 h-16"
        />
      </div>

   
      <h1 className="text-blue-950 text-2xl md:text-3xl font-bold mb-4">
        Thank you!
      </h1>
      <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-sm">
        Thanks for confirming your subscription! We hope you have fun using our
        platform. If you ever need support, please feel free to email us at support@loremgaming.com
      </p>

    </div>
  )
}