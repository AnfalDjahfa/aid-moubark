import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import "./style.css";
import confetti from "canvas-confetti";

function App() {
  const [showPopup, setShowPopup] = useState(false);

   const playSound = () => {
    const audio = new Audio("aid.mp3");
    audio.play();
  };


  const handleConfetti = () => {
    confetti({
      particleCount: 200,
      spread: 120,
      startVelocity: 30,
      scalar: 1.2,
    });

    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 60,
      });
    }, 300);

    playSound();
    setShowPopup(true); // 💬 popup
  };

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="container">

      {/* عنوان */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🎉 أنفال تتمنى لكم عيد مبارك 🎉
      </motion.h1>

      {/* نص */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
       
        أهنئكم بمناسبة عيد الفطر السعيد
        
         أعاده الله علينا وعليكم بالخير  
        أدام الله أعيادكم بقرب من تحبون  
        وتقبل الله صيامكم وقيامكم ❤️
      </motion.p>

      {/* صورة */}
      <div data-aos="fade-up">
        <img src="/aid.png" alt="aid" className="image" />
      </div>

      {/* زر */}
      <motion.button
        onClick={handleConfetti}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="btn"
      >
        🎁  انقر هنا تشو✨
      </motion.button>

      {/* 🔥 Popup */}
      {showPopup && (
        <motion.div
          className="popup"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          <h2> (
             ذَٰلِكَ وَمَن يُعَظِّمْ شَعَائِرَ اللَّهِ فَإِنَّهَا مِن تَقْوَى الْقُلُوبِ )
           [الحج:32]
                              
                            
</h2>
         

          <button onClick={() => setShowPopup(false)}>
             غلق
          </button>
        </motion.div>
      )}

    </div>
  );
}

export default App;