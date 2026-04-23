import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
// CHỖ THAY ĐỔI 1: Import instance 'api' thay vì axios thuần để có Token
import api from '../api/index'; 

// --- CÁC COMPONENT PHỤ GIỮ NGUYÊN ---
const FeatureCard = ({ icon, title, desc }) => (
  <div className="p-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center md:text-left">
    <div className="text-3xl mb-4">{icon}</div>
    <h3 className="text-lg font-bold text-gray-700 mb-2">{title}</h3>
    <p className="text-sm text-gray-400 font-medium leading-relaxed">{desc}</p>
  </div>
);

const StepWrapper = ({ children, title, onBack }) => (
  <div className="max-w-md mx-auto p-4 animate-in slide-in-from-right duration-500">
    <button onClick={onBack} className="mb-6 text-gray-400 hover:text-green-600 flex items-center gap-2 font-bold transition-colors italic">
       ← Quay lại
    </button>
    <h2 className="text-3xl font-black text-gray-800 mb-8">{title}</h2>
    {children}
  </div>
);

const OptionBtn = ({ label, sub, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full p-6 rounded-3xl text-left transition-all duration-300 border-2 ${
      active ? 'border-green-600 bg-green-50' : 'border-gray-100 bg-white hover:border-green-200'
    }`}
  >
    <p className={`text-xl font-black ${active ? 'text-green-700' : 'text-gray-700'}`}>{label}</p>
    <p className="text-sm text-gray-400 font-medium">{sub}</p>
  </button>
);

const InputGroup = ({ label, ...props }) => (
  <div>
    <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">{label}</label>
    <input {...props} className="w-full p-5 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500 font-bold" />
  </div>
);

// --- COMPONENT CHÍNH ---
const Onboarding = ({ userId, onComplete }) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    gender: 'Male',
    dateOfBirth: '',
    height: '',
    weight: '',
    goal: 'MAINTAIN',
    activityLevel: 'SEDENTARY'
  });
  const [loading, setLoading] = useState(false);

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const selectValue = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    nextStep();
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);

    const tid = toast.loading("Zestio đang tính toán chỉ số cho bạn...");

    try {
      // CHỖ THAY ĐỔI 2: Xóa URL tuyệt đối, chỉ dùng path tương đối qua instance 'api'
      await api.post(`/profiles/${userId}`, formData);
      
      toast.success(`Chào mừng ${formData.fullName}! Mục tiêu đã sẵn sàng.`, { id: tid });
      
      setTimeout(() => onComplete(), 1500);
    } catch (err) {
      // Nếu lỗi 403 hiện ra ở đây, nghĩa là Token của Chanh bị hết hạn hoặc sai
      toast.error("Không thể lưu hồ sơ. Hãy thử đăng nhập lại nhé!", { id: tid });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // --- PHẦN RENDER (GIỮ NGUYÊN LOGIC CỦA CHANH) ---
  if (step === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 animate-in fade-in duration-1000">
        <div className="absolute top-10 left-10 w-32 h-32 bg-green-100 rounded-full blur-3xl opacity-50 -z-10"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50 -z-10"></div>

        <div className="text-center max-w-2xl mb-12">
          <div className="inline-block px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-xs font-black tracking-widest uppercase mb-6 shadow-sm">
            Sức khỏe của bạn • Ưu tiên của chúng tôi
          </div>
          <h1 className="text-5xl font-black text-gray-800 mb-6 leading-[1.1]">
            Kiểm soát dinh dưỡng <br />
            <span className="text-green-600 italic">theo cách của bạn.</span>
          </h1>
          <p className="text-gray-500 text-lg font-medium leading-relaxed px-6">
            Zestio không chỉ là một trình theo dõi Calo. Chúng tôi đồng hành cùng bạn 
            để thiết lập thói quen ăn uống khoa học và bền vững.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mb-12 px-4">
          <FeatureCard icon="🎯" title="Cá nhân hóa" desc="Tính toán mục tiêu Calo & Macro dựa trên chỉ số thật của bạn." />
          <FeatureCard icon="🍎" title="Ghi chép nhanh" desc="Thư viện thực phẩm đa dạng, ghi lại bữa ăn chỉ trong vài giây." />
          <FeatureCard icon="📈" title="Phân tích" desc="Biểu đồ xu hướng giúp bạn điều chỉnh lộ trình kịp thời." />
        </div>

        <div className="flex flex-col items-center gap-4">
          <button onClick={nextStep} className="group relative px-12 py-5 bg-gray-900 text-white rounded-[2.5rem] font-black text-xl shadow-2xl transition-all hover:bg-green-600 active:scale-95">
            BẮT ĐẦU NGAY 🚀
            <div className="absolute inset-0 rounded-[2.5rem] bg-green-400 opacity-0 group-hover:opacity-20 blur-xl transition-opacity"></div>
          </button>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Chỉ mất khoảng 1 phút hoàn thành</p>
        </div>
      </div>
    );
  }

  // --- CÁC BƯỚC KHẢO SÁT ---
  if (step === 1) return (
    <StepWrapper title="Giới tính của bạn là gì?" onBack={prevStep}>
      <div className="grid grid-cols-1 gap-4">
        <OptionBtn label="Nam" sub="Mạnh mẽ & Năng động" active={formData.gender === 'Male'} onClick={() => selectValue('gender', 'Male')} />
        <OptionBtn label="Nữ" sub="Dịu dàng & Khỏe khoắn" active={formData.gender === 'Female'} onClick={() => selectValue('gender', 'Female')} />
      </div>
    </StepWrapper>
  );

  if (step === 2) return (
    <StepWrapper title="Mục tiêu chính của bạn?" onBack={prevStep}>
      <div className="grid grid-cols-1 gap-4">
        <OptionBtn label="Giảm cân 📉" sub="Đốt mỡ thừa hiệu quả" active={formData.goal === 'LOSE_WEIGHT'} onClick={() => selectValue('goal', 'LOSE_WEIGHT')} />
        <OptionBtn label="Giữ cân ⚖️" sub="Duy trì vóc dáng hiện tại" active={formData.goal === 'MAINTAIN'} onClick={() => selectValue('goal', 'MAINTAIN')} />
        <OptionBtn label="Tăng cân 📈" sub="Xây dựng cơ bắp & Thể trọng" active={formData.goal === 'GAIN_WEIGHT'} onClick={() => selectValue('goal', 'GAIN_WEIGHT')} />
      </div>
    </StepWrapper>
  );

  if (step === 3) return (
    <StepWrapper title="Tần suất vận động?" onBack={prevStep}>
      <div className="grid grid-cols-1 gap-4">
        <OptionBtn label="Ít vận động" sub="Làm việc văn phòng, ít đi lại" active={formData.activityLevel === 'SEDENTARY'} onClick={() => selectValue('activityLevel', 'SEDENTARY')} />
        <OptionBtn label="Vận động nhẹ" sub="Tập luyện 1-2 buổi/tuần" active={formData.activityLevel === 'LIGHTLY_ACTIVE'} onClick={() => selectValue('activityLevel', 'LIGHTLY_ACTIVE')} />
        <OptionBtn label="Vận động vừa" sub="Tập luyện 3-5 buổi/tuần" active={formData.activityLevel === 'MODERATELY_ACTIVE'} onClick={() => selectValue('activityLevel', 'MODERATELY_ACTIVE')} />
        <OptionBtn label="Vận động nhiều" sub="Vận động cường độ cao mỗi ngày" active={formData.activityLevel === 'VERY_ACTIVE'} onClick={() => selectValue('activityLevel', 'VERY_ACTIVE')} />
      </div>
    </StepWrapper>
  );

  if (step === 4) return (
    <StepWrapper title="Chỉ số thể trạng" onBack={prevStep}>
      <div className="space-y-6">
        <InputGroup label="Chiều cao (cm)" name="height" value={formData.height} onChange={handleChange} placeholder="VD: 170" type="number" />
        <InputGroup label="Cân nặng (kg)" name="weight" value={formData.weight} onChange={handleChange} placeholder="VD: 60" type="number" />
        <InputGroup label="Ngày sinh" name="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleChange} />
        <button onClick={nextStep} disabled={!formData.height || !formData.weight || !formData.dateOfBirth} className="w-full py-4 bg-green-600 text-white rounded-2xl font-bold shadow-lg disabled:bg-gray-200">Tiếp theo</button>
      </div>
    </StepWrapper>
  );

  return (
    <StepWrapper title="Bước cuối cùng!" onBack={prevStep}>
      <div className="space-y-6">
        <InputGroup label="Họ và tên của bạn" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Nhập tên của bạn..." />
        <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
            <p className="text-sm text-blue-700 leading-relaxed font-medium">
                🌟 <b>Gần xong rồi!</b> Zestio sẽ dựa vào thông tin này để thiết kế lộ trình riêng cho bạn.
            </p>
        </div>
        <button onClick={handleSubmit} disabled={loading || !formData.fullName} className="w-full py-5 bg-green-600 text-white rounded-3xl font-black text-xl shadow-xl hover:bg-green-700 transition-all active:scale-95 disabled:bg-gray-200">
          {loading ? "ĐANG TÍNH TOÁN..." : "XEM KẾT QUẢ 🏁"}
        </button>
      </div>
    </StepWrapper>
  );
};

export default Onboarding;