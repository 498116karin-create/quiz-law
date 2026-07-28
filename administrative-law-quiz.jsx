import { useState } from "react";
import { Stamp, CheckCircle2, XCircle, RotateCcw, ScrollText, Circle } from "lucide-react";

// ============================================================
// เฉลย (ANSWER KEY) — แก้ไขตรงนี้ทีหลังได้เลย
// ใส่ 0 = "เป็นคำสั่งทางปกครอง", 1 = "ไม่เป็นคำสั่งทางปกครอง"
// ถ้ายังไม่รู้เฉลยข้อไหน ให้ปล่อยเป็น null ไว้ก่อน ระบบจะข้ามการตรวจข้อนั้น
// ============================================================
const ANSWER_KEY = [null, null, null, null, null, null, null, null, null, null];

const POINTS_PER_QUESTION = 3; // 10 ข้อ x 3 คะแนน = 30 คะแนน

const QUESTIONS = [
  "การวินิจฉัยอุทธรณ์กรณีการเพิกถอนการออกโฉนดที่ดิน",
  "การพิจารณาให้การสนับสนุนสินเชื่อแก่ตลาดในความส่งเสริมของกรมการค้าภายในที่อนุมัติให้เอกชนกู้เงิน",
  "การมีหนังสือบอกเลิกสัญญาการใช้ที่ดินราชพัสดุ",
  "การขยายเวลาสัญญาเช่าที่ดินราชพัสดุ",
  "นายอำเภอให้รื้อถอนรั้วและสิ่งปลูกสร้างออกไปจากบริเวณที่สาธารณประโยชน์",
  "การดำเนินการสอบสวนและการสั่งคดีอาญา",
  "คำสั่งออกโฉนดที่ดิน",
  "อธิบดีกรมที่ดินให้เพิกถอนการออกเอกสาร น.ส.3 ก.",
  "การเรียกให้เจ้าหน้าที่ในสังกัดชดใช้ค่าสินไหมทดแทน",
  "ไม่เลื่อนขั้นเงินเดือนของนายสุทธิชัย ข้าราชการสำนักงานจังหวัดสงขลา",
];

const OPTIONS = ["เป็นคำสั่งทางปกครอง", "ไม่เป็นคำสั่งทางปกครอง"];

export default function AdministrativeLawQuiz() {
  const [studentName, setStudentName] = useState("");
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const allAnswered = answers.every((a) => a !== null) && studentName.trim().length > 0;

  const handleSelect = (qIndex, optIndex) => {
    if (submitted) return;
    const next = [...answers];
    next[qIndex] = optIndex;
    setAnswers(next);
    setError("");
  };

  const handleSubmit = () => {
    if (!studentName.trim()) {
      setError("กรุณากรอกชื่อ - สกุล รหัสนักศึกษา");
      return;
    }
    if (!answers.every((a) => a !== null)) {
      setError("กรุณาตอบให้ครบทุกข้อก่อนส่งคำตอบ");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setSubmitted(false);
    setError("");
  };

  const gradedCount = ANSWER_KEY.filter((k) => k !== null).length;
  const correctCount = ANSWER_KEY.reduce(
    (sum, key, i) => (key !== null && answers[i] === key ? sum + 1 : sum),
    0
  );
  const scoreEarned = correctCount * POINTS_PER_QUESTION;
  const scorePossible = gradedCount * POINTS_PER_QUESTION;

  return (
    <div
      style={{
        background: "#F6F1E4",
        minHeight: "100%",
        fontFamily: "'Sarabun', sans-serif",
        color: "#1F2A37",
        padding: "0",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+Thai:wght@500;700&family=Sarabun:wght@400;500;600;700&display=swap');
        .qkey-option {
          transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.1s ease;
        }
        .qkey-option:active { transform: scale(0.995); }
        @keyframes stampDown {
          0% { opacity: 0; transform: scale(2.4) rotate(-14deg); }
          60% { opacity: 1; transform: scale(0.92) rotate(-14deg); }
          80% { transform: scale(1.04) rotate(-14deg); }
          100% { opacity: 1; transform: scale(1) rotate(-14deg); }
        }
        .stamp-anim { animation: stampDown 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        @media (prefers-reduced-motion: reduce) {
          .stamp-anim { animation: none; }
        }
      `}</style>

      <div style={{ maxWidth: "700px", margin: "0 auto", padding: "48px 20px 80px" }}>
        {/* Letterhead */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "10px" }}>
            <ScrollText size={30} color="#A9823C" strokeWidth={1.6} />
          </div>
          <div
            style={{
              fontFamily: "'Noto Serif Thai', serif",
              fontSize: "26px",
              fontWeight: 700,
              letterSpacing: "0.01em",
            }}
          >
            สอบย่อย คำสั่งทางปกครอง 1.2569
          </div>
          <div style={{ fontSize: "14px", color: "#8A7F63", marginTop: "4px" }}>
            รวม 30 คะแนน · จงเลือกตอบคำตอบที่ถูกต้อง
          </div>
          <div
            style={{
              width: "120px",
              height: "3px",
              background: "repeating-linear-gradient(90deg, #A9823C 0, #A9823C 6px, transparent 6px, transparent 10px)",
              margin: "18px auto 0",
            }}
          />
        </div>

        {/* Student info */}
        <div
          style={{
            background: "#FBF8EF",
            border: "1px solid #DCD3B4",
            borderRadius: "6px",
            padding: "20px 22px",
            marginBottom: "28px",
          }}
        >
          <label
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: 600,
              marginBottom: "8px",
              color: "#4A4230",
            }}
          >
            ชื่อ - สกุล รหัสนักศึกษา <span style={{ color: "#A63328" }}>*</span>
          </label>
          <input
            type="text"
            value={studentName}
            disabled={submitted}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="คำตอบของคุณ"
            style={{
              width: "100%",
              border: "none",
              borderBottom: "2px solid #C9C2A8",
              background: "transparent",
              padding: "6px 2px",
              fontSize: "15px",
              fontFamily: "'Sarabun', sans-serif",
              outline: "none",
              color: submitted ? "#8A7F63" : "#1F2A37",
            }}
          />
        </div>

        {/* Questions */}
        {QUESTIONS.map((qText, qIndex) => {
          const key = ANSWER_KEY[qIndex];
          const selected = answers[qIndex];
          const isCorrect = submitted && key !== null && selected === key;
          const isWrong = submitted && key !== null && selected !== key;

          return (
            <div
              key={qIndex}
              style={{
                background: "#FBF8EF",
                border: "1px solid #DCD3B4",
                borderRadius: "6px",
                padding: "20px 22px",
                marginBottom: "16px",
                borderLeft: submitted
                  ? `4px solid ${key === null ? "#C9C2A8" : isCorrect ? "#3F6B4F" : "#A63328"}`
                  : "4px solid #A9823C",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "12px" }}>
                <div
                  style={{
                    fontFamily: "'Noto Serif Thai', serif",
                    fontWeight: 600,
                    fontSize: "15.5px",
                    lineHeight: 1.6,
                  }}
                >
                  <span style={{ color: "#A9823C" }}>ข้อ {qIndex + 1}.</span> {qText}
                  <span style={{ color: "#A63328" }}> *</span>
                </div>
                {submitted && (
                  <div style={{ flexShrink: 0, marginLeft: "10px" }}>
                    {key === null ? (
                      <span style={{ fontSize: "12px", color: "#8A7F63", whiteSpace: "nowrap" }}>ยังไม่มีเฉลย</span>
                    ) : isCorrect ? (
                      <CheckCircle2 size={20} color="#3F6B4F" />
                    ) : (
                      <XCircle size={20} color="#A63328" />
                    )}
                  </div>
                )}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {OPTIONS.map((opt, optIndex) => {
                  const isSelected = selected === optIndex;
                  const isTheAnswer = submitted && key === optIndex;

                  let borderColor = "#DCD3B4";
                  let bg = "transparent";
                  if (!submitted && isSelected) {
                    borderColor = "#A9823C";
                    bg = "#F2E9D2";
                  } else if (submitted && isSelected && key !== null) {
                    borderColor = isCorrect ? "#3F6B4F" : "#A63328";
                    bg = isCorrect ? "#E9F1EC" : "#F6E9E7";
                  } else if (submitted && isTheAnswer && !isSelected) {
                    borderColor = "#3F6B4F";
                    bg = "#E9F1EC";
                  }

                  return (
                    <button
                      key={optIndex}
                      onClick={() => handleSelect(qIndex, optIndex)}
                      disabled={submitted}
                      className="qkey-option"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        width: "100%",
                        textAlign: "left",
                        padding: "10px 14px",
                        borderRadius: "5px",
                        border: `1.5px solid ${borderColor}`,
                        background: bg,
                        cursor: submitted ? "default" : "pointer",
                        fontFamily: "'Sarabun', sans-serif",
                        fontSize: "14.5px",
                        color: "#1F2A37",
                      }}
                    >
                      {isSelected ? (
                        <Circle size={16} fill="#A9823C" color="#A9823C" strokeWidth={0} />
                      ) : (
                        <Circle size={16} color="#C9C2A8" strokeWidth={1.5} />
                      )}
                      {opt}
                      {submitted && isTheAnswer && !isSelected && (
                        <span style={{ marginLeft: "auto", fontSize: "12px", color: "#3F6B4F" }}>
                          คำตอบที่ถูก
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {error && (
          <div
            style={{
              background: "#F6E9E7",
              border: "1px solid #D9A8A0",
              color: "#A63328",
              borderRadius: "5px",
              padding: "10px 14px",
              fontSize: "14px",
              marginBottom: "16px",
            }}
          >
            {error}
          </div>
        )}

        {/* Actions */}
        {!submitted ? (
          <button
            onClick={handleSubmit}
            style={{
              width: "100%",
              background: "#1F2A37",
              color: "#F6F1E4",
              border: "none",
              borderRadius: "6px",
              padding: "14px",
              fontSize: "15.5px",
              fontWeight: 600,
              fontFamily: "'Sarabun', sans-serif",
              cursor: "pointer",
              marginTop: "8px",
            }}
          >
            ส่งคำตอบ
          </button>
        ) : (
          <div style={{ marginTop: "28px", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              className="stamp-anim"
              style={{
                width: "148px",
                height: "148px",
                borderRadius: "50%",
                border: "3px solid #A63328",
                boxShadow: "0 0 0 3px #F6F1E4, 0 0 0 5px #A63328",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#A63328",
                background: "#FBF8EF",
              }}
            >
              <Stamp size={22} strokeWidth={1.6} />
              <div style={{ fontFamily: "'Noto Serif Thai', serif", fontWeight: 700, fontSize: "22px", marginTop: "4px" }}>
                {gradedCount > 0 ? `${scoreEarned}/${scorePossible}` : "รอเฉลย"}
              </div>
              <div style={{ fontSize: "11px", marginTop: "2px" }}>
                {gradedCount > 0 ? "คะแนนที่ได้" : "ยังไม่ใส่เฉลย"}
              </div>
            </div>

            <div style={{ marginTop: "18px", fontSize: "14px", color: "#4A4230", textAlign: "center" }}>
              {gradedCount === 0 ? (
                <>ยังไม่ได้ใส่เฉลยในระบบ (ANSWER_KEY) — เมื่อใส่เฉลยแล้ว ระบบจะตรวจและให้คะแนนอัตโนมัติ</>
              ) : gradedCount < QUESTIONS.length ? (
                <>ตรวจแล้ว {gradedCount} จาก {QUESTIONS.length} ข้อ (ข้อที่เหลือยังไม่มีเฉลย)</>
              ) : (
                <>คุณตอบถูก {correctCount} จาก {QUESTIONS.length} ข้อ</>
              )}
            </div>

            <button
              onClick={handleReset}
              style={{
                marginTop: "20px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: "transparent",
                border: "1.5px solid #C9C2A8",
                color: "#4A4230",
                borderRadius: "6px",
                padding: "9px 18px",
                fontSize: "14px",
                fontFamily: "'Sarabun', sans-serif",
                cursor: "pointer",
              }}
            >
              <RotateCcw size={15} />
              ทำแบบทดสอบใหม่
            </button>
          </div>
        )}

        <div style={{ textAlign: "center", fontSize: "12px", color: "#B0A98A", marginTop: "40px" }}>
          Hatyai University · แบบทดสอบนี้สร้างขึ้นใหม่เพื่อการฝึกฝน ไม่ใช่ฟอร์มต้นฉบับ
        </div>
      </div>
    </div>
  );
}
