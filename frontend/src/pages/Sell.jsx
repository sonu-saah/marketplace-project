import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Sell() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null); 
  const [imageFile, setImageFile] = useState(null);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "", brand: "", category: "Sneakers", condition: "New",
    buyPrice: "", rentPrice: "", aiVerification: false,
    phone: "", location: "", description: "" 
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      setImageFile(file);
    }
  };

  // ✨ AI Smart Description Generator (No wrong pricing, only pure copywriting magic)
 const handleAiDescription = async () => {
    if (!formData.name || !formData.brand) {
      alert("Please enter Product Name and Brand first!");
      return;
    }

    try {
      setIsAiLoading(true);
      // Backend ko saari details bhejo taaki AI description likh sake
      const res = await axios.post("http://localhost:5000/api/ai/price-suggestion", {
        productName: formData.name,
        brand: formData.brand,
        category: formData.category,
        condition: formData.condition
      });

      console.log("AI Response Data:", res.data); // 🔥 Isse terminal (F12 -> Console) mein check karo

      if (res.data && res.data.description) {
        setFormData(prev => ({
          ...prev,
          description: res.data.description // Yahan naya description set hoga
        }));
      } else {
        alert("AI responded, but description was empty.");
      }
    } catch (error) {
      console.error("AI Error:", error);
      alert("Error: " + (error.response?.data?.message || "Check console"));
    } finally {
      setIsAiLoading(false);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const sellerId = localStorage.getItem("urbnlace_user_id") || localStorage.getItem("userId");
    
    if (!sellerId) {
      alert("Please login first to list an item! 🛑");
      navigate("/login");
      return;
    }

    if (!imageFile) {
      alert("Please upload a product image first! 📸");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const formDataToSend = new FormData();
      
      formDataToSend.append("sellerId", sellerId); 
      formDataToSend.append("title", formData.name);
      formDataToSend.append("brand", formData.brand);
      formDataToSend.append("category", formData.category);
      formDataToSend.append("condition", formData.condition);
      formDataToSend.append("price", formData.buyPrice); // Seller apna manual price daalega jo hamesha 100% accurate hoga
      formDataToSend.append("description", formData.description || "OLX Resale item listed on URBNLACE");
      formDataToSend.append("isBuyable", true);
      formDataToSend.append("isRentable", false);
      formDataToSend.append("phone", formData.phone);
      formDataToSend.append("location", formData.location);
      formDataToSend.append("listingType", "resale");
      formDataToSend.append("image", imageFile); 

      await axios.post("http://localhost:5000/api/products/add", formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      
      alert(`🎉 Boom! Your ${formData.brand} ${formData.name} is now live in the Vault!`);
      navigate("/profile");

    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to list item. Server error!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-[#E5B074] selection:text-black pb-20 pt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-12 flex flex-col xl:flex-row gap-16">
        
        {/* Left Side: Instructions */}
        <div className="xl:w-1/3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E5B074]/30 bg-[#E5B074]/10 mb-6">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#E5B074]">OLX Seller Studio + AI</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.1] mb-6">
            Drop Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5B074] to-[#A26744]">Grails.</span>
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed mb-10">
            List your pre-owned items with manual pricing control, location tracking, and Gemini AI Description Writer.
          </p>
        </div>

        {/* Right Side: The Form */}
        <div className="xl:w-2/3">
          <form onSubmit={handleSubmit} className="bg-[#0A0A0A] border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#E5B074]/5 rounded-full blur-[80px] pointer-events-none"></div>

            <div 
              onClick={() => fileInputRef.current.click()} 
              className="w-full h-48 rounded-2xl border-2 border-dashed border-white/20 hover:border-[#E5B074] flex flex-col items-center justify-center cursor-pointer transition-colors mb-8 bg-[#111] group overflow-hidden relative"
            >
               <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
               
               {imagePreview ? (
                 <>
                   <div 
                     className="absolute inset-0 bg-cover bg-center blur-xl opacity-40" 
                     style={{ backgroundImage: `url(${imagePreview})` }}
                   ></div>
                   <img src={imagePreview} alt="Preview" className="relative h-full w-full object-contain p-2 z-10" />
                 </>
               ) : (
                 <>
                   <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-3 group-hover:bg-[#E5B074]/20 transition-colors">
                       <span className="text-xl">📸</span>
                   </div>
                   <p className="text-sm font-bold text-gray-300 group-hover:text-[#E5B074] transition-colors">Drag & drop product images</p>
                   <p className="text-[10px] text-gray-500 mt-2 uppercase tracking-widest">or click to browse files</p>
                 </>
               )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 block">Product Name</label>
                <input required name="name" value={formData.name} onChange={handleChange} type="text" placeholder="e.g., iPhone 16 Pro Max" className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#E5B074] transition-colors" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 block">Brand</label>
                <input required name="brand" value={formData.brand} onChange={handleChange} type="text" placeholder="e.g., Apple, Nike, Sony" className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#E5B074] transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 block">Contact Phone Number</label>
                <input required name="phone" value={formData.phone} onChange={handleChange} type="text" placeholder="e.g., +91 9876543210" className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#E5B074] transition-colors" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 block">Location / City</label>
                <input required name="location" value={formData.location} onChange={handleChange} type="text" placeholder="e.g., Delhi, Mumbai" className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#E5B074] transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 block">Category</label>
                <select name="category" value={formData.category} onChange={handleChange} className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#E5B074] transition-colors">
                  <option value="Sneakers">Sneakers</option>
                  <option value="Watches">Watches</option>
                  <option value="Apparel">Apparel</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Tech">Tech / Appliances</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 block">Condition</label>
                <select name="condition" value={formData.condition} onChange={handleChange} className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#E5B074] transition-colors">
                  <option value="New">Brand New / Unopened</option>
                  <option value="Mint">Mint Condition</option>
                  <option value="Used">Gently Used</option>
                </select>
              </div>
            </div>

            {/* 🔥 Manual Pricing Field (100% Reliable) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 block">Resale / Selling Price (₹)</label>
                <input required name="buyPrice" value={formData.buyPrice} onChange={handleChange} type="number" placeholder="Enter your expected price" className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#E5B074] transition-colors" />
              </div>
            </div>

            {/* ✨ AI Smart Description Assistant Bar */}
            <div className="mb-6 bg-indigo-950/30 border border-indigo-500/30 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-widest">✨ AI Description Writer</h4>
                <p className="text-[11px] text-gray-400 mt-0.5">Let AI write an attractive professional description for your listing.</p>
              </div>
              <button 
                type="button" 
                onClick={handleAiDescription}
                disabled={isAiLoading}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shrink-0"
              >
                {isAiLoading ? "Writing..." : "Generate Description"}
              </button>
            </div>

            <div className="mb-8">
              <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2 block">Product Description</label>
              <textarea name="description" rows="3" value={formData.description} onChange={handleChange} placeholder="Write or generate description using AI..." className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#E5B074] transition-colors"></textarea>
            </div>

            <button disabled={isSubmitting} type="submit" className="w-full py-4 bg-gradient-to-r from-[#E5B074] to-[#C98A47] text-black text-xs font-black tracking-widest uppercase rounded-xl hover:shadow-[0_0_20px_rgba(229,176,116,0.3)] transition-all flex justify-center items-center gap-2 transform active:scale-95">
              {isSubmitting ? (
                 <>
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                  Processing Resale Listing...
                 </>
              ) : "List Item for Resale"}
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}