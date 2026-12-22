import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Pin } from 'lucide-react';
import { profile } from '../data/resume';
import { staggerContainer, staggerItem, EASE_OUT } from './Motion';

function PushPin({ color = 'red', onUnpin, label = 'card' }) {
  const gradients = {
    red: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(228,64,42,1) 25%, rgba(148,42,27,1) 100%)',
    blue: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(42,123,209,1) 25%, rgba(27,80,136,1) 100%)',
    purple: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(123,92,214,1) 25%, rgba(80,60,139,1) 100%)',
    green: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(46,158,107,1) 25%, rgba(30,103,70,1) 100%)',
    yellow: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.85) 0%, rgba(242,183,5,1) 25%, rgba(157,119,3,1) 100%)'
  };

  return (
    <motion.button
      type="button"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        onUnpin?.();
      }}
      whileHover={{ scale: 1.25, y: -2 }}
      whileTap={{ scale: 0.9 }}
      aria-label={`Unpin ${label}`}
      title={`Click pin to unpin "${label}"`}
      className="group/pin absolute -top-3 left-1/2 -translate-x-1/2 w-[24px] h-[24px] rounded-full shadow-[3px_6px_6px_rgba(40,20,0,0.45)] z-30 cursor-pointer ring-2 ring-white/40 hover:ring-white focus:outline-none focus:ring-white"
      style={{ backgroundImage: gradients[color] || gradients.red }}
    >
      <span className="pointer-events-none opacity-0 group-hover/pin:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-zinc-950/90 text-[10px] font-heading font-semibold text-white whitespace-nowrap shadow">
        Unpin
      </span>
    </motion.button>
  );
}

function Polaroid({
  src,
  caption,
  baseRotate = 0,
  pinColor,
  className = '',
  imgClassName = 'object-top',
  boardRef,
  onUnpin,
  onDragMoved
}) {
  return (
    <motion.figure
      layout
      variants={staggerItem}
      initial={{ opacity: 0, scale: 0.9, rotate: baseRotate }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: baseRotate }}
      exit={{ opacity: 0, scale: 0.78, y: 24, rotate: baseRotate + 10, transition: { duration: 0.22 } }}
      drag
      dragConstraints={boardRef}
      dragMomentum={false}
      dragElastic={0.1}
      onDragEnd={onDragMoved}
      whileHover={{
        scale: 1.05,
        rotate: 0,
        y: -4,
        zIndex: 35,
        transition: { type: 'spring', stiffness: 320, damping: 22 }
      }}
      whileDrag={{
        scale: 1.07,
        rotate: 0,
        zIndex: 50,
        cursor: 'grabbing'
      }}
      className={`relative bg-white p-2.5 pb-3 shadow-[0_28px_45px_-22px_rgba(60,30,0,0.55)] cursor-grab active:cursor-grabbing select-none ${className}`}
    >
      <PushPin color={pinColor} onUnpin={onUnpin} label={caption} />
      <div className="w-full aspect-[5/5.5] overflow-hidden bg-zinc-200 pointer-events-none">
        <img
          src={src}
          alt={caption}
          className={`w-full h-full object-cover ${imgClassName}`}
          loading="lazy"
          draggable={false}
        />
      </div>
      <figcaption className="pt-2.5 pb-1 text-center font-hand font-bold text-[19px] sm:text-[21px] leading-[1.1] text-[#2b3a4e]">
        {caption}
      </figcaption>
    </motion.figure>
  );
}

const BOARD_ITEMS = [
  { id: 'photo_laugh', label: 'Mid-laugh Polaroid' },
  { id: 'photo_coldplay', label: 'Coldplay Night' },
  { id: 'photo_driving', label: 'Forever Driving Partner' },
  { id: 'notepad', label: 'Off the clock Note' },
  { id: 'boarding_pass', label: 'IndiGo Boarding Pass' },
  { id: 'vinyl_card', label: 'On Repeat • Apple Music' },
  { id: 'photo_therapist', label: 'Gaming Therapist' },
  { id: 'photo_sister', label: 'User #1: My Sister' },
  { id: 'photo_cars', label: 'I Stop For Cars' },
  { id: 'photo_veera', label: 'My Roommate, Veera' },
  { id: 'photo_badminton', label: 'Badminton Reset' },
  { id: 'sticky_note', label: '40 Tabs Sticky Note' }
];

export default function LifeBeyondWorkBoard() {
  const boardRef = useRef(null);
  const [unpinnedIds, setUnpinnedIds] = useState([]);
  const [hasMoved, setHasMoved] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);

  const isPinned = (id) => !unpinnedIds.includes(id);

  const handleUnpin = (id) => {
    setUnpinnedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handlePinBack = (id) => {
    setUnpinnedIds((prev) => prev.filter((item) => item !== id));
  };

  const handleResetBoard = () => {
    setUnpinnedIds([]);
    setHasMoved(false);
    setResetVersion((v) => v + 1);
  };

  const unpinnedItems = BOARD_ITEMS.filter((item) => unpinnedIds.includes(item.id));
  const isDirty = unpinnedIds.length > 0 || hasMoved;

  return (
    <motion.div
      ref={boardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      className="corkboard-surface relative rounded-[28px] p-5 sm:p-8 lg:p-10 overflow-hidden"
    >
      {/* Subtle warm radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 30% 20%, rgba(255,236,200,0.35) 0%, rgba(255,236,200,0) 55%)'
        }}
      />

      {/* Top Interactive Bar */}
      <div className="relative z-40 flex flex-wrap items-center justify-between gap-3 mb-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#241306]/70 border border-white/15 text-[11px] font-heading font-semibold text-[#ffe8c8] backdrop-blur-sm shadow-xs">
            <Pin className="w-3 h-3 text-[#ffd454]" strokeWidth={2.2} />
            <span>Click any pin to unpin • Drag cards on board</span>
          </span>

          <AnimatePresence>
            {unpinnedItems.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, scale: 0.85, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: -6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePinBack(item.id)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 hover:bg-white text-[#13233a] text-[11px] font-heading font-bold shadow-sm border border-[#9a6b3f]/40 cursor-pointer transition-colors"
                title={`Re-pin "${item.label}" to board`}
              >
                <Pin className="w-3 h-3 text-[#e6192e]" strokeWidth={2.2} />
                <span>+ {item.label}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <motion.button
          type="button"
          onClick={handleResetBoard}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Reset all pinned cards and positions"
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-heading font-bold text-[11px] uppercase tracking-wider shadow-md border transition-colors cursor-pointer shrink-0 ${
            isDirty
              ? 'bg-[#e6192e] hover:bg-[#ff1e1e] text-white border-white/30'
              : 'bg-[#241306]/85 hover:bg-[#150a02] text-[#ffe8c8] border-white/20'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={2.2} />
          <span>Reset Board</span>
        </motion.button>
      </div>

      {/* Responsive Interactive Collage Grid */}
      <motion.div
        key={resetVersion}
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-8 items-start min-h-[360px]"
      >
        {/* Column 1: Mid-laugh + Coldplay + Driving Partner */}
        <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-8 items-center">
          <AnimatePresence>
            {isPinned('photo_laugh') && (
              <Polaroid
                key="photo_laugh"
                src="/assets/prithivi/life_mid_laugh.png"
                caption="me, probably mid-laugh"
                baseRotate={-4}
                pinColor="red"
                className="w-[220px] sm:w-[240px]"
                imgClassName="object-[50%_40%]"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_laugh')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}

            {isPinned('photo_coldplay') && (
              <Polaroid
                key="photo_coldplay"
                src="/assets/prithivi/life_coldplay.png"
                caption="Coldplay. Best night ever."
                baseRotate={3}
                pinColor="yellow"
                className="w-[205px] sm:w-[220px]"
                imgClassName="object-center"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_coldplay')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}

            {isPinned('photo_driving') && (
              <Polaroid
                key="photo_driving"
                src="/assets/prithivi/life_driving_partner.png"
                caption="My forever driving partner"
                baseRotate={-2.5}
                pinColor="purple"
                className="w-[205px] sm:w-[220px]"
                imgClassName="object-center"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_driving')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Column 2: Ruled Paper Notepad + Boarding Pass + Apple Music Vinyl */}
        <div className="md:col-span-8 lg:col-span-5 flex flex-col gap-8 items-center">
          <AnimatePresence>
            {isPinned('notepad') && (
              <motion.div
                key="notepad"
                layout
                variants={staggerItem}
                initial={{ opacity: 0, scale: 0.92, rotate: 1.5 }}
                animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
                exit={{ opacity: 0, scale: 0.8, y: 24, rotate: 8, transition: { duration: 0.22 } }}
                drag
                dragConstraints={boardRef}
                dragMomentum={false}
                dragElastic={0.1}
                onDragEnd={() => setHasMoved(true)}
                whileHover={{ rotate: 0, y: -4, zIndex: 35, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
                whileDrag={{ scale: 1.03, rotate: 0, zIndex: 50, cursor: 'grabbing' }}
                className="relative ruled-paper w-full max-w-[460px] rounded-xs px-8 sm:px-11 py-7 shadow-[0_28px_40px_-22px_rgba(60,30,0,0.6)] cursor-grab active:cursor-grabbing select-none"
              >
                <PushPin color="blue" onUnpin={() => handleUnpin('notepad')} label="Off the clock Note" />
                <p className="font-cork font-bold text-[12px] tracking-[2px] uppercase text-[#ff6b4a]">
                  Off the clock
                </p>
                <h3 className="mt-1.5 font-cork font-extrabold text-[26px] sm:text-[30px] leading-[1.08] tracking-[-0.8px] text-[#13233a]">
                  Hi, I&apos;m Prithivi. Not the work version.
                </h3>

                <div className="mt-4">
                  <div className="font-cork font-semibold text-[20px] sm:text-[22px] text-[#13233a]">
                    Things I can&apos;t stop doing
                  </div>
                  <ul className="mt-1 space-y-0.5 pl-5 list-disc font-cork font-medium text-[15px] sm:text-[17px] leading-[31px] text-[#2b3a4e]">
                    <li>Life is short, Load another game</li>
                    <li>Long drives, music way too loud</li>
                    <li>Racket is my weapon</li>
                  </ul>
                </div>

                <div className="mt-4">
                  <div className="font-cork font-semibold text-[20px] sm:text-[22px] text-[#13233a]">
                    When I&apos;m not in Figma
                  </div>
                  <ul className="mt-1 space-y-0.5 pl-5 list-disc font-cork font-medium text-[15px] sm:text-[17px] leading-[31px] text-[#2b3a4e]">
                    <li>Apple Music is on. Always.</li>
                    <li>Asking &ldquo;but why?&rdquo; about everything</li>
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Apple Music Vinyl Record Card */}
            {isPinned('vinyl_card') && (
              <motion.div
                key="vinyl_card"
                layout
                variants={staggerItem}
                initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                exit={{ opacity: 0, scale: 0.8, y: 24, rotate: -8, transition: { duration: 0.22 } }}
                drag
                dragConstraints={boardRef}
                dragMomentum={false}
                dragElastic={0.1}
                onDragEnd={() => setHasMoved(true)}
                whileHover={{ rotate: 0, scale: 1.03, y: -4, zIndex: 35, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
                whileDrag={{ scale: 1.05, rotate: 0, zIndex: 50, cursor: 'grabbing' }}
                className="relative flex items-center bg-[#18181b] text-white rounded-2xl p-4 pr-6 gap-4 shadow-[0_24px_34px_-18px_rgba(30,15,0,0.65)] border border-white/10 cursor-grab active:cursor-grabbing select-none"
              >
                <PushPin color="green" onUnpin={() => handleUnpin('vinyl_card')} label="On Repeat • Apple Music" />
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#fb5c74] to-[#fa233b] flex items-center justify-center shadow-lg shrink-0">
                  <img
                    src="/assets/figma/apple_music_icon.svg"
                    alt="Apple Music"
                    className="w-9 h-9"
                    draggable={false}
                  />
                </div>
                <div className="space-y-0.5">
                  <div className="font-cork font-extrabold text-xl leading-tight">On repeat</div>
                  <div className="font-cork text-sm text-white/75">Apple Music</div>
                  <div className="font-hand font-bold text-base text-[#ffd454]">music is life</div>
                </div>
                <div className="ml-2 w-12 h-12 rounded-full bg-zinc-950 border-2 border-zinc-700 flex items-center justify-center shrink-0 animate-spin-slow">
                  <div className="w-4 h-4 rounded-full bg-[#fa233b] border-2 border-white/60" />
                </div>
              </motion.div>
            )}

            {/* IndiGo Boarding Pass */}
            {isPinned('boarding_pass') && (
              <motion.div
                key="boarding_pass"
                layout
                variants={staggerItem}
                initial={{ opacity: 0, scale: 0.92, rotate: 2.5 }}
                animate={{ opacity: 1, scale: 1, rotate: 2.5 }}
                exit={{ opacity: 0, scale: 0.8, y: 24, rotate: 10, transition: { duration: 0.22 } }}
                drag
                dragConstraints={boardRef}
                dragMomentum={false}
                dragElastic={0.1}
                onDragEnd={() => setHasMoved(true)}
                whileHover={{ rotate: 0, y: -4, zIndex: 35, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
                whileDrag={{ scale: 1.03, rotate: 0, zIndex: 50, cursor: 'grabbing' }}
                className="relative w-full max-w-[465px] drop-shadow-[0_24px_22px_rgba(60,30,0,0.38)] cursor-grab active:cursor-grabbing select-none"
              >
                <PushPin color="red" onUnpin={() => handleUnpin('boarding_pass')} label="IndiGo Boarding Pass" />
                <div className="flex rounded-[16px] overflow-hidden">
                  <div className="flex-1 bg-white">
                    <div className="bg-[#010888] px-5 py-3 flex items-center justify-between text-white">
                      <span className="font-cork text-[26px] leading-none">Indigo</span>
                      <span className="font-cork font-bold text-[11px] tracking-[2px] uppercase opacity-90">
                        Boarding Pass
                      </span>
                    </div>

                    <div className="px-5 py-4 flex items-center justify-between gap-2">
                      <div>
                        <div className="font-cork font-extrabold text-[34px] sm:text-[38px] leading-none text-[#13233a]">
                          MAA
                        </div>
                        <div className="font-cork font-medium text-xs sm:text-sm text-[#4b5d72] mt-1">
                          Chennai
                        </div>
                      </div>

                      <div className="flex-1 flex items-center justify-center relative px-2">
                        <div className="w-full border-t-2 border-dashed border-[#d71920]/70" />
                        <div className="absolute bg-white rounded-full p-1">
                          <img
                            src="/assets/figma/plane_icon.svg"
                            alt="Flight"
                            className="w-6 h-6"
                            draggable={false}
                          />
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-cork font-extrabold text-[34px] sm:text-[38px] leading-none text-[#13233a]">
                          HYD
                        </div>
                        <div className="font-cork font-medium text-xs sm:text-sm text-[#4b5d72] mt-1">
                          Hyderabad
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-4 pt-1 grid grid-cols-3 gap-2 border-t border-zinc-100">
                      <div>
                        <div className="font-cork font-semibold text-[10px] tracking-[1.5px] uppercase text-[#4b5d72]">
                          Passenger
                        </div>
                        <div className="font-cork font-bold text-sm text-[#13233a] truncate">
                          {profile.name}
                        </div>
                      </div>
                      <div>
                        <div className="font-cork font-semibold text-[10px] tracking-[1.5px] uppercase text-[#4b5d72]">
                          Seat
                        </div>
                        <div className="font-cork font-bold text-sm text-[#13233a]">
                          23A
                        </div>
                      </div>
                      <div>
                        <div className="font-cork font-semibold text-[10px] tracking-[1.5px] uppercase text-[#4b5d72]">
                          Home
                        </div>
                        <div className="font-cork font-bold text-sm text-[#13233a]">
                          Both
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="w-[74px] sm:w-[86px] bg-[#fbf4e8] border-l-2 border-dashed border-[#13233a]/20 flex flex-col items-center justify-between py-4 px-2">
                    <span
                      className="font-cork font-bold text-xs tracking-wider text-[#010888] whitespace-nowrap"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      MAA ⇄ HYD
                    </span>

                    <div
                      className="w-12 h-8 opacity-85"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(90deg, #13233a 0px, #13233a 2px, transparent 2px, transparent 4.5px, #13233a 4.5px, #13233a 5.5px, transparent 5.5px, transparent 8.5px)'
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Column 3: Grid of Gaming, Sister, Cars, Veera, Badminton & Sticky Note */}
        <div className="md:col-span-12 lg:col-span-4 grid grid-cols-2 lg:grid-cols-2 gap-6 items-center justify-items-center">
          <AnimatePresence>
            {isPinned('photo_therapist') && (
              <Polaroid
                key="photo_therapist"
                src="/assets/prithivi/life_gaming_therapist.png"
                caption="My therapist has a power button"
                baseRotate={4}
                pinColor="green"
                className="w-[180px] sm:w-[196px]"
                imgClassName="object-center"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_therapist')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}

            {isPinned('photo_sister') && (
              <Polaroid
                key="photo_sister"
                src="/assets/prithivi/life_sister.png"
                caption="user #1: my sister"
                baseRotate={-3}
                pinColor="blue"
                className="w-[180px] sm:w-[196px]"
                imgClassName="object-center"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_sister')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}

            {isPinned('photo_cars') && (
              <Polaroid
                key="photo_cars"
                src="/assets/prithivi/life_cars.png"
                caption="I stop for cars. always."
                baseRotate={-2}
                pinColor="yellow"
                className="w-[180px] sm:w-[196px]"
                imgClassName="object-center"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_cars')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}

            {isPinned('photo_veera') && (
              <Polaroid
                key="photo_veera"
                src="/assets/prithivi/life_veera.png"
                caption="my roommate, Veera"
                baseRotate={3}
                pinColor="red"
                className="w-[180px] sm:w-[196px]"
                imgClassName="object-center"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_veera')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}

            {isPinned('photo_badminton') && (
              <Polaroid
                key="photo_badminton"
                src="/assets/prithivi/life_badminton.png"
                caption="Badminton, my reset button"
                baseRotate={-3.5}
                pinColor="blue"
                className="w-[180px] sm:w-[196px]"
                imgClassName="object-center"
                boardRef={boardRef}
                onUnpin={() => handleUnpin('photo_badminton')}
                onDragMoved={() => setHasMoved(true)}
              />
            )}

            {isPinned('sticky_note') && (
              <motion.div
                key="sticky_note"
                layout
                variants={staggerItem}
                initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
                animate={{ opacity: 1, scale: 1, rotate: 3 }}
                exit={{ opacity: 0, scale: 0.78, y: 20, rotate: 12, transition: { duration: 0.22 } }}
                drag
                dragConstraints={boardRef}
                dragMomentum={false}
                dragElastic={0.1}
                onDragEnd={() => setHasMoved(true)}
                whileHover={{ rotate: 0, scale: 1.04, y: -4, zIndex: 35, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                whileDrag={{ scale: 1.06, rotate: 0, zIndex: 50, cursor: 'grabbing' }}
                className="relative bg-[#d9ccff] w-full max-w-[196px] p-5 rounded-tl-[4px] rounded-tr-[4px] rounded-bl-[4px] rounded-br-[20px] shadow-[0_22px_35px_-18px_rgba(60,30,0,0.55)] cursor-grab active:cursor-grabbing select-none"
              >
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUnpin('sticky_note');
                  }}
                  aria-label="Unpin 40 Tabs Sticky Note"
                  title="Click tape to unpin sticky note"
                  className="group/tape absolute -top-3.5 left-1/2 -translate-x-1/2 w-[92px] h-[26px] bg-white/60 hover:bg-white/85 shadow-xs -rotate-[3deg] cursor-pointer transition-colors flex items-center justify-center"
                >
                  <span className="opacity-0 group-hover/tape:opacity-100 text-[9px] font-heading font-bold uppercase tracking-wider text-[#13233a]">
                    Unpin
                  </span>
                </button>
                <div className="font-cork text-[22px] leading-[1.12] text-[#13233a]">
                  My brain has 40 tabs open.
                </div>
                <div className="mt-2 font-cork font-bold text-[11px] tracking-[1.4px] uppercase text-[#13233a]/65">
                  Overthinker.<br />Mostly curiosity.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <p className="relative z-10 mt-8 text-center lg:text-right font-hand text-[22px] sm:text-[25px] text-[#ffe4c9] drop-shadow-[0_1px_3px_rgba(40,20,0,0.4)]">
        When i am not in design i usually make noise : )
      </p>
    </motion.div>
  );
}
