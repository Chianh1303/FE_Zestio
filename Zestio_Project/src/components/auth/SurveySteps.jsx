import React, { useState } from 'react';

// --- CÁC COMPONENT PHỤ (Dùng nội bộ trong file này) ---
const StepWrapper = ({ children, title, onBack, motivation }) => (
  <div className="animate-in slide-in-from-right duration-500">
    <button onClick={onBack} className="mb-4 text-gray-400 hover:text-green-600 flex items-center gap-2 font-bold transition-colors italic text-sm">
       ← Quay lại
    </button>
    <h2 className="text-3xl font-black text-gray-800 mb-2">{title}</h2>
    {motivation && <p className="text-green-600 font-medium italic mb-6 text-sm">{motivation}</p>}
    {children}
  </div>
);

const OptionBtn = ({ label, sub, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full p-5 rounded-3xl text-left transition-all duration-300 border-2 mb-3 ${
      active ? 'border-green-600 bg-green-50' : 'border-gray-100 bg-white hover:border-green-200'
    }`}
  >
    <p className={`text-lg font-black ${active ? 'text-green-700' : 'text-gray-700'}`}>{label}</p>
    <p className="text-xs text-gray-400 font-medium">{sub}</p>
  </button>
);

// --- COMPONENT CHÍNH ---
const SurveySteps = ({ onComplete, onBack }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    gender: 'Male',
    goal: 'MAINTAIN',
    activityLevel: 'SEDENTARY',
    height: '',
    weight: '',
    dateOfBirth: ''
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => {
    if (step === 1) onBack(); // Nếu ở bước 1 mà quay lại thì về Intro
    else setStep(prev => prev - 1);
  };

  const selectValue = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    nextStep();
  };

  // Bước cuối cùng: Trả dữ liệu về AuthPage để chuyển sang màn Register
  const handleFinishSurvey = () => {
    onComplete(formData); 
  };

  return (
    <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-10 min-h-[600px] flex flex-col justify-center">
      
      {step === 1 && (
        <StepWrapper title="Giới tính của bạn?" onBack={prevStep}>
          <OptionBtn label="Nam" sub="Mạnh mẽ & Năng động" active={formData.gender === 'Male'} onClick={() => selectValue('gender', 'Male')} />
          <OptionBtn label="Nữ" sub="Dịu dàng & Khỏe khoắn" active={formData.gender === 'Female'} onClick={() => selectValue('gender', 'Female')} />
        </StepWrapper>
      )}

      {step === 2 && (
        <StepWrapper 
          title="Mục tiêu của bạn?" 
          onBack={prevStep}
          motivation="🔥 Một mục tiêu rõ ràng là 50% của thành công!"
        >
          <OptionBtn label="Giảm cân 📉" sub="Đốt mỡ thừa hiệu quả" onClick={() => selectValue('goal', 'LOSE_WEIGHT')} />
          <OptionBtn label="Giữ cân ⚖️" sub="Duy trì vóc dáng hiện tại" onClick={() => selectValue('goal', 'MAINTAIN')} />
          <OptionBtn label="Tăng cân 📈" sub="Xây dựng cơ bắp" onClick={() => selectValue('goal', 'GAIN_WEIGHT')} />
        </StepWrapper>
      )}

      {step === 3 && (
        <StepWrapper 
          title="Chỉ số cơ thể" 
          onBack={prevStep}
          motivation="⚡ Zestio cần những con số này để tính Calo cho bạn."
        >
          <div className="space-y-4">
            <input 
              type="number" placeholder="Chiều cao (cm)" 
              className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 font-bold"
              value={formData.height} onChange={(e) => setFormData({...formData, height: e.target.value})}
            />
            <input 
              type="number" placeholder="Cân nặng (kg)" 
              className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 font-bold"
              value={formData.weight} onChange={(e) => setFormData({...formData, weight: e.target.value})}
            />
            <input 
              type="date" 
              className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 font-bold"
              value={formData.dateOfBirth} onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
            />
            <button 
              disabled={!formData.height || !formData.weight}
              onClick={handleFinishSurvey}
              className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black shadow-xl disabled:bg-gray-200"
            >
              TIẾP TỤC ĐỂ ĐĂNG KÝ ➔
            </button>
          </div>
        </StepWrapper>
      )}

    </div>
  );
};

export default SurveySteps;