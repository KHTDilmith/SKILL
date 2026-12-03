import React from 'react';
import registry from './registry.json';
import { renderCharacterSvgInner } from './render-svg.mjs';

export interface CharacterSvgProps {
  /** Exact character ID from registry.json (e.g., "char_nethmi", "char_wimalasiri", "bg_teen_01") */
  characterId: string;
  /** Optional named outfit variant for main characters (e.g., "school_uniform", "home_sarong") */
  outfit?: string;
  /** Optional expression override ("happy" | "hopeful" | "proud" | "determined" | "sad" | "tearful" | "tired" | "stressed" | "shy" | "peaceful" | "neutral") */
  expression?: string;
  /** Physical body pose */
  pose?:
    | 'standing'
    | 'running'
    | 'sitting'
    | 'sitting_typing'
    | 'sitting_writing'
    | 'head_on_desk'
    | 'lying_down'
    | 'phone_ear'
    | 'phone_dialing'
    | 'pointing'
    | 'reaching_comfort'
    | 'holding_hand'
    | 'chest_pain_seated'
    | 'thinking_one_hand'
    | 'thinking_two_hands'
    | 'hand_on_heart'
    | 'open_palms';
  /** Smooth eye-closing progress from 0 (fully open) to 1 (gently closed) */
  eyesClosedProgress?: number;
  /** Optional held prop override (e.g. "smartphone" | "handbag" | "clipboard" | "none") */
  propOverride?: string;
  /** Optional hairstyle override (e.g. "high_ponytail" for flashback distinction) */
  hairStyleOverride?: string;
  /** Optional outfit primary/secondary color overrides (e.g. showing weeks passed with a fresh dress color) */
  outfitPrimaryOverride?: string;
  outfitSecondaryOverride?: string;
  /** Facing direction */
  facing?: 'left' | 'right';
  /** Render height in pixels (width scales proportionally at 260:400) */
  height?: number;
  /** Include grounded elliptical contact shadow */
  showShadow?: boolean;
  /** Optional current Remotion frame for organic breathing / bobbing / emphasis motion (prevents >3s static poses!) */
  frame?: number;
  /** Optional subtle motion preset driven by `frame` ("idle" | "walk" | "run" | "talk" | "emphasis" | "none") */
  motion?: 'idle' | 'walk' | 'run' | 'talk' | 'emphasis' | 'none';
  /** Optional React style */
  style?: React.CSSProperties;
}

export const CHARACTER_MAP = new Map(
  registry.characters.map((ch) => [ch.id, ch])
);

/**
 * Drop-in Remotion Character Component.
 * Imports directly from registry.json + render-svg.mjs to guarantee 100% visual consistency
 * across every short (9:16) and long (16:9) Sinhala Motivation video.
 */
export const CharacterSvg: React.FC<CharacterSvgProps> = ({
  characterId,
  outfit,
  expression,
  pose = 'standing',
  eyesClosedProgress = 0,
  propOverride,
  hairStyleOverride,
  outfitPrimaryOverride,
  outfitSecondaryOverride,
  facing = 'right',
  height = 400,
  showShadow = true,
  frame,
  motion = 'none',
  style,
}) => {
  const charData = CHARACTER_MAP.get(characterId);
  if (!charData) {
    throw new Error(`Unknown characterId "${characterId}". Check characters/registry.json.`);
  }

  const width = Math.round((height * 260) / 400);
  const innerSvg = renderCharacterSvgInner(charData, {
    outfit,
    expression,
    pose,
    eyesClosedProgress,
    propOverride,
    hairStyleOverride,
    outfitPrimaryOverride,
    outfitSecondaryOverride,
    isTalking: motion === 'talk',
    facing,
    showShadow,
    frame: frame ?? 0,
  });

  // Deterministic frame-driven micro-motion (zero CSS transitions; guarantees characters never freeze >3s)
  let motionTransform = '';
  if (typeof frame === 'number' && motion !== 'none') {
    if (motion === 'idle') {
      const breatheY = Math.sin(frame / 18) * 1.8;
      const breatheScaleY = 1 + Math.sin(frame / 18) * 0.008;
      motionTransform = `translateY(${breatheY.toFixed(2)}px) scaleY(${breatheScaleY.toFixed(4)})`;
    } else if (motion === 'walk') {
      const bobY = Math.abs(Math.sin(frame / 5)) * -6.5;
      const leanDeg = Math.sin(frame / 5) * 1.6;
      motionTransform = `translateY(${bobY.toFixed(2)}px) rotate(${leanDeg.toFixed(2)}deg)`;
    } else if (motion === 'run') {
      const bobY = Math.abs(Math.sin(frame / 3.2)) * -11.5;
      const leanDeg = Math.sin(frame / 3.2) * 2.8;
      motionTransform = `translateY(${bobY.toFixed(2)}px) rotate(${leanDeg.toFixed(2)}deg)`;
    } else if (motion === 'talk') {
      const talkY = Math.sin(frame / 4.5) * -2.6;
      const talkRot = Math.sin(frame / 9) * 1.1;
      motionTransform = `translateY(${talkY.toFixed(2)}px) rotate(${talkRot.toFixed(2)}deg)`;
    } else if (motion === 'emphasis') {
      const pop = 1 + Math.sin(Math.min(frame, 12) * (Math.PI / 12)) * 0.055;
      motionTransform = `scale(${pop.toFixed(4)})`;
    }
  }

  const mergedStyle: React.CSSProperties = {
    transformOrigin: '50% 93%',
    overflow: 'visible',
    ...(motionTransform ? { transform: motionTransform } : {}),
    ...style,
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 260 400"
      width={width}
      height={height}
      style={mergedStyle}
      dangerouslySetInnerHTML={{ __html: innerSvg }}
    />
  );
};

export default CharacterSvg;
