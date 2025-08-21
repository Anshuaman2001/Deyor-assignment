export default function PaymentSection() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold mb-8 text-center">Payment Information</h2>
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* UPI Payment */}
          <div className="space-y-4">
            <div className="flex items-center mb-4">
              <div className="bg-purple-100 rounded-full p-3 mr-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold">UPI Payment</h3>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">UPI ID</p>
              <p className="text-lg font-mono font-semibold text-purple-700">deyor.adventures@icici</p>
            </div>
          </div>

          {/* Bank Transfer */}
          <div className="space-y-4">
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 rounded-full p-3 mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21v-4m0 0V9a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold">Bank Transfer</h3>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg space-y-3">
              <div>
                <p className="text-sm text-gray-600">Account Number</p>
                <p className="font-mono font-semibold text-blue-700">50200020693595</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">IFSC Code</p>
                <p className="font-mono font-semibold text-blue-700">HDFC0000485</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Bank Name</p>
                <p className="font-semibold text-blue-700">HDFC Bank</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Branch</p>
                <p className="font-semibold text-blue-700">Udyog Vihar, Gurgaon</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Beneficiary Name</p>
                <p className="font-semibold text-blue-700">Deyor Adventures Private Limited</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-amber-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
            </svg>
            <div>
              <h4 className="font-semibold text-amber-800 mb-1">Important Payment Notes</h4>
              <ul className="text-sm text-amber-700 space-y-1">
                <li>• Your booking is confirmed only upon receipt of payment</li>
                <li>• Please review all booking details carefully before payment</li>
                <li>• Changes or cancellations may be subject to fees</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
