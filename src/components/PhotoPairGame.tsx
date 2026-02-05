"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

// 5 images
const imagesList = [
  "/game-photos/v1.avif",
  "/game-photos/v2.avif",
  "/game-photos/v3.avif",
  "/game-photos/v4.avif",
  "/game-photos/v5.avif",
];

// 5 pairs = 10 cards
const imagePairs = imagesList.flatMap((img) => [img, img]);

const shuffleArray = (array: string[]) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// Mini heart layout (10 slots)
const heartLayout = [
  [null, 0, 1, null],
  [2, 3, 4, 5],
  [null, 6, 7, null],
  [null, null, 8, null],
  [null, null, 9, null],
];

type ValentinesProposalProps = {
  handleShowProposal: () => void;
};

export default function PhotoPairGame({
  handleShowProposal,
}: ValentinesProposalProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [incorrect, setIncorrect] = useState<number[]>([]);
  const [images] = useState(() => shuffleArray(imagePairs));

  // Handle card click
  const handleClick = (index: number) => {
    if (
      selected.length === 2 ||
      selected.includes(index) ||
      matched.includes(index)
    )
      return;

    setSelected((prev) => [...prev, index]);
  };

  // Compare selected cards (FIXED LOGIC)
  useEffect(() => {
    if (selected.length !== 2) return;

    const [first, second] = selected;

    if (images[first] === images[second]) {
      setMatched((prev) => [...prev, first, second]);
      setSelected([]);
    } else {
      setIncorrect([first, second]);

      setTimeout(() => {
        setIncorrect([]);
        setSelected([]);
      }, 800);
    }
  }, [selected, images]);

  // Win condition
  useEffect(() => {
    if (matched.length === imagePairs.length) {
      handleShowProposal();
    }
  }, [matched, handleShowProposal]);

  return (
    <div className="grid grid-cols-4 gap-2 max-w-[95vw] mx-auto place-items-center">
      {heartLayout.flat().map((index, i) =>
        index !== null ? (
          <motion.div
            key={i}
            className="w-20 h-20 relative cursor-pointer"
            whileHover={{ scale: 1.1 }}
            onClick={() => handleClick(index)}
            style={{ perspective: "1000px" }}
          >
            {/* Back */}
            {!selected.includes(index) && !matched.includes(index) && (
              <div className="w-full h-full bg-gray-300 rounded-md absolute" />
            )}

            {/* Front */}
            {(selected.includes(index) || matched.includes(index)) && (
              <motion.div
                className="w-full h-full absolute"
                initial={{ rotateY: -180 }}
                animate={{ rotateY: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src={images[index]}
                  alt=""
                  fill
                  className="rounded-md object-cover"
                />
              </motion.div>
            )}

            {/* Incorrect animation */}
            {incorrect.includes(index) && (
              <motion.div
                className="absolute inset-0 bg-red-500 rounded-md"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.5 }}
              />
            )}
          </motion.div>
        ) : (
          <div key={i} className="w-20 h-20" />
        )
      )}
    </div>
  );
}
