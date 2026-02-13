"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function ValentinePage() {
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const [stage, setStage] = useState("name");
  const [noClicks, setNoClicks] = useState(0);

  const handleSubmit = () => {
    if (name.trim() !== "") {
      setSubmittedName(name);
      setStage("question");
    }
  };

  const handleYes = () => setStage("yes");
  const handleFinal = () => setStage("final");
  const handleNo = () => setNoClicks((prev) => prev + 1);

  const noMessages = [
    "Think again… 🥺",
    "Are you really sure? 💔",
    "I really like you…",
    "Please don’t say no 😢",
    "You mean a lot to me 💖",
    "One more chance? 🌹",
    "You’re the only girl I’ve ever loved 💕",
  ];

  const currentNoMessage = noMessages[noClicks % noMessages.length];

  const noButtonTexts = [
    "No 😢",
    "Still No 😶",
    "I said No 🙈",
    "Why No 😭",
    "Okay… No 💔",
  ];

  const currentNoButtonText =
    noButtonTexts[noClicks % noButtonTexts.length];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 flex items-center justify-center p-6 overflow-hidden relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl w-full bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl p-8 text-center relative"
      >
        {/* Floating Hearts */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={"heart-" + i}
            initial={{ y: 250, opacity: 0, scale: 0.6 }}
            animate={{ y: -250, opacity: 1, scale: 1 }}
            transition={{ duration: 7, repeat: Infinity, delay: i * 0.6 }}
            className="absolute text-red-400 text-xl pointer-events-none"
            style={{ left: `${5 + i * 9}%` }}
          >
            ❤️
          </motion.div>
        ))}

        {/* Floating Teddy Bears */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={"teddy-" + i}
            initial={{ y: 300, opacity: 0, rotate: -20 }}
            animate={{ y: -260, opacity: 1, rotate: 20 }}
            transition={{ duration: 9, repeat: Infinity, delay: i * 1 }}
            className="absolute text-3xl pointer-events-none"
            style={{ left: `${10 + i * 15}%` }}
          >
            🧸
          </motion.div>
        ))}

        {/* Floating Roses */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={"rose-" + i}
            initial={{ y: 280, opacity: 0, rotate: -30, scale: 0.8 }}
            animate={{ y: -260, opacity: 1, rotate: 30, scale: 1 }}
            transition={{ duration: 8, repeat: Infinity, delay: i * 0.8 }}
            className="absolute text-2xl pointer-events-none"
            style={{ left: `${8 + i * 11}%` }}
          >
            🌹
          </motion.div>
        ))}

        {/* Stage 1 — Name */}
        {stage === "name" && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-3">
              <h1 className="text-5xl font-extrabold text-red-600 tracking-wide">
                Identification Required
              </h1>

              <div className="w-24 h-1 bg-red-500 mx-auto rounded-full" />

              <p className="text-gray-600 text-lg">
                Enter your name to proceed
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-6 py-3 rounded-xl border border-pink-300 text-lg focus:outline-none focus:ring-2 focus:ring-red-400 shadow-inner"
              />

              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmit}
                className="px-8 py-3 bg-red-500 text-white rounded-xl text-lg font-semibold shadow-lg hover:bg-red-600 transition"
              >
                Continue
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Stage 2 — Question */}
        {stage === "question" && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-pink-600">
              {submittedName}, will you be my date? 💖
            </h2>

            {noClicks > 0 && (
              <motion.p
                key={noClicks}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-gray-700"
              >
                {currentNoMessage}
              </motion.p>
            )}

            <div className="flex gap-4 justify-center">
              <motion.button
                type="button"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleYes}
                className="px-6 py-3 bg-red-500 text-white rounded-xl shadow-lg"
              >
                Yes 💕
              </motion.button>

              <motion.button
                type="button"
                key={noClicks}
                whileHover={{ scale: 1.05 }}
                onClick={handleNo}
                className="px-6 py-3 bg-gray-300 text-gray-800 rounded-xl shadow-lg"
              >
                {currentNoButtonText}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Stage 3 — YES */}
        {stage === "yes" && (
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="space-y-6"
          >
            <motion.h2
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl font-bold text-red-600"
            >
              You said YES ❤️
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-700 leading-relaxed"
            >
              {submittedName}, you’re the first girl I mention in my prayers. 💫
              <br />
              <br />
              Whenever I close my eyes… it’s your face I see first, like my heart already knows where it belongs.
              <br />
              <br />
              Thank you for saying yes… it truly means more to me than words can explain. ❤️
            </motion.p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleFinal}
              className="px-6 py-3 bg-pink-500 text-white rounded-xl shadow-lg"
            >
              One More Thing 💌
            </motion.button>
          </motion.div>
        )}

        {/* Stage 4 — FINAL */}
        {stage === "final" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <motion.h2
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-4xl font-bold text-pink-600"
            >
              I Love You, {submittedName} ❤️
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-700"
            >
              No matter where life takes us…
              <br />
              I promise to stand beside you,
              laugh with you,
              support you,
              and love you with all my heart. 💞
              <br />
              <br />
              This is just the beginning of our story… 🌹
            </motion.p>

            <motion.div
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: [0, 1.2, 1], rotate: 0, opacity: 1 }}
              transition={{ duration: 1.2, type: "spring" }}
              className="text-6xl flex justify-center"
            >
              <motion.span
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
              >
                💖
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
