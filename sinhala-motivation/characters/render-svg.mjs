// Deterministic 2D Vector SVG Character Rig Engine for Sinhala Motivation Remotion Universe
// Single Source of Truth: Both Remotion <CharacterSvg /> and Preview PNG Renderer use this exact module.

export function resolveCharacter(baseChar, outfitName = null, expressionOverride = null) {
  const c = { ...baseChar };
  if (outfitName && baseChar.outfits && baseChar.outfits[outfitName]) {
    Object.assign(c, baseChar.outfits[outfitName]);
  }
  if (expressionOverride) {
    c.expression = expressionOverride;
  }
  return c;
}

export function renderCharacterSvgInner(charData, options = {}) {
  const {
    outfit = null,
    expression = null,
    facing = 'right',
    showShadow = true,
    pose = 'standing',
    eyesClosedProgress = 0,
    propOverride = undefined,
    hairStyleOverride = undefined,
    outfitPrimaryOverride = undefined,
    outfitSecondaryOverride = undefined,
    isTalking = false,
    frame = 0,
  } = options;

  const c = resolveCharacter(charData, outfit, expression);
  if (propOverride !== undefined) {
    c.prop = propOverride;
  }
  if (hairStyleOverride !== undefined) {
    c.hairStyle = hairStyleOverride;
  }
  if (outfitPrimaryOverride !== undefined) {
    c.outfitPrimary = outfitPrimaryOverride;
  }
  if (outfitSecondaryOverride !== undefined) {
    c.outfitSecondary = outfitSecondaryOverride;
  }
  const stroke = '#231B17';
  const sw = 3.2;
  const isChild = c.ageGroup === 'child';
  const isElder = c.ageGroup === 'elder';
  const isMid = c.ageGroup === 'mid';
  const isMale = c.gender === 'male';
  const isChubby = c.build === 'chubby';

  // Canvas coordinate system: viewBox="0 0 260 400"
  // Ground plane at y = 372, center x = 130
  const cx = 130;
  const groundY = 372;
  const headR = isChild ? 44 : 40;
  const bodyScaleY = isChild ? 0.78 : 1.0;
  const shoulderW = (isMale ? 34 : 28) * (isChubby ? 1.18 : 1.0) * (isChild ? 0.82 : 1.0);
  const waistW = (isMale ? 30 : 24) * (isChubby ? 1.24 : 1.0) * (isChild ? 0.84 : 1.0);

  const headY = isChild ? 156 : 108;
  const neckTop = headY + headR - 4;
  const shoulderY = neckTop + (isChild ? 14 : 16);
  const waistY = shoulderY + Math.round(74 * bodyScaleY);
  const kneeY = waistY + Math.round(62 * bodyScaleY);
  const ankleY = groundY - 14;

  const parts = [];

  // 0. Ground contact shadow (omitted when lying_down on bed or head_on_desk)
  if (showShadow && pose !== 'lying_down' && pose !== 'head_on_desk') {
    parts.push(
      `<ellipse cx="${cx}" cy="${groundY}" rx="${isChild ? 44 : 52}" ry="11" fill="rgba(35,27,23,0.20)" />`
    );
  }

  const flipOpen = facing === 'left' ? `<g transform="translate(260,0) scale(-1,1)">` : `<g>`;
  parts.push(flipOpen);

  const isSeatedPose =
    pose === 'sitting' ||
    pose === 'sitting_typing' ||
    pose === 'sitting_writing' ||
    pose === 'chest_pain_seated' ||
    pose === 'thinking_one_hand' ||
    pose === 'thinking_two_hands';

  // Special pose transforms for rich physical acting (v2.3 Universe Standard)
  if (pose === 'lying_down') {
    // Character lying peacefully on bed, head resting gently to the left on pillow, torso extending right
    parts.push(`<g transform="translate(132, 232) rotate(-78) translate(-130, -172)">`);
  } else if (pose === 'head_on_desk') {
    // Leaning forward onto study desk with head resting gently on folded arms
    parts.push(`<g transform="translate(130, 260) rotate(12) translate(-130, -215)">`);
  } else if (pose === 'running') {
    // Dynamic forward running lean
    parts.push(`<g transform="translate(130, 320) rotate(9) translate(-130, -320)">`);
  } else if (pose === 'chest_pain_seated') {
    // Seated & slumping/leaning back against chair clutching chest
    parts.push(`<g transform="translate(0, 30) rotate(-11 130 250)">`);
  } else if (isSeatedPose) {
    // Lowered hips onto chair / bed edge
    parts.push(`<g transform="translate(0, 28)">`);
  }

  // 1. Back Props (Backpacks)
  if (c.prop === 'backpack_navy' || c.prop === 'backpack_mint' || c.prop === 'small_bag') {
    const bpColor =
      c.prop === 'backpack_navy' ? '#1E3A5F' : c.prop === 'backpack_mint' ? '#10B981' : '#D97706';
    const bpTrim =
      c.prop === 'backpack_navy' ? '#60A5FA' : c.prop === 'backpack_mint' ? '#D1FAE5' : '#FEF3C7';
    parts.push(
      `<rect x="${cx - shoulderW - 14}" y="${shoulderY + 6}" width="24" height="${isChild ? 48 : 60}" rx="10" fill="${bpColor}" stroke="${stroke}" stroke-width="${sw}" />`,
      `<path d="M${cx - shoulderW - 10} ${shoulderY + 22} L${cx - shoulderW + 6} ${shoulderY + 22}" stroke="${bpTrim}" stroke-width="3" stroke-linecap="round" />`
    );
  }

  // 2. Back Hair Layer (for head_on_desk, render inside head group so braids move with head!)
  if (pose !== 'head_on_desk') {
    parts.push(renderBackHair(c, cx, headY, headR, shoulderY, stroke, sw));
  }

  // 3. Legs & Shoes (Pose-aware: sitting/sitting_typing bends knees; running strides; head_on_desk tucks lower legs)
  if (isSeatedPose) {
    const legCol = c.outfitStyle === 'school_frock' || c.outfitStyle === 'casual_frock' ? c.skin : (c.outfitSecondary || '#1E293B');
    const shoeCol = c.shoes === 'barefoot' ? c.skin : (c.shoes || '#1E293B');
    parts.push(
      `<rect x="${cx - 22}" y="${waistY + 10}" width="16" height="58" rx="7" fill="${legCol}" stroke="${stroke}" stroke-width="${sw}" />`,
      `<rect x="${cx + 6}" y="${waistY + 10}" width="16" height="58" rx="7" fill="${legCol}" stroke="${stroke}" stroke-width="${sw}" />`,
      `<ellipse cx="${cx - 14}" cy="${waistY + 72}" rx="14" ry="7.5" fill="${shoeCol}" stroke="${stroke}" stroke-width="${sw - 0.3}" />`,
      `<ellipse cx="${cx + 14}" cy="${waistY + 72}" rx="14" ry="7.5" fill="${shoeCol}" stroke="${stroke}" stroke-width="${sw - 0.3}" />`
    );
  } else if (pose === 'running') {
    const stride = Math.sin(frame * 0.55) * 24;
    const legCol = c.outfitStyle === 'school_frock' || c.outfitStyle === 'casual_frock' ? c.skin : (c.outfitSecondary || '#1E293B');
    const shoeCol = c.shoes === 'barefoot' ? c.skin : (c.shoes || '#1E293B');
    parts.push(
      `<g transform="rotate(${stride} ${cx - 12} ${waistY + 10})">`,
      `<rect x="${cx - 20}" y="${waistY + 6}" width="14" height="${ankleY - waistY - 8}" rx="6" fill="${legCol}" stroke="${stroke}" stroke-width="${sw}" />`,
      `<ellipse cx="${cx - 12}" cy="${groundY - 12}" rx="13" ry="7.5" fill="${shoeCol}" stroke="${stroke}" stroke-width="${sw - 0.3}" />`,
      `</g>`,
      `<g transform="rotate(${-stride} ${cx + 12} ${waistY + 10})">`,
      `<rect x="${cx + 6}" y="${waistY + 6}" width="14" height="${ankleY - waistY - 8}" rx="6" fill="${legCol}" stroke="${stroke}" stroke-width="${sw}" />`,
      `<ellipse cx="${cx + 14}" cy="${groundY - 12}" rx="13" ry="7.5" fill="${shoeCol}" stroke="${stroke}" stroke-width="${sw - 0.3}" />`,
      `</g>`
    );
  } else if (pose !== 'head_on_desk') {
    parts.push(renderLegsAndShoes(c, cx, waistY, kneeY, ankleY, groundY, waistW, stroke, sw));
  }

  // 4. Arms (for foreground poses like chest_pain_seated / thinking / phone_dialing / hand_on_heart, drawn AFTER torso/head!)
  const isForegroundArmPose =
    pose === 'chest_pain_seated' ||
    pose === 'thinking_one_hand' ||
    pose === 'thinking_two_hands' ||
    pose === 'phone_dialing' ||
    pose === 'hand_on_heart' ||
    pose === 'sitting_writing';

  if (!isForegroundArmPose) {
    parts.push(renderArms(c, cx, shoulderY, waistY, shoulderW, stroke, sw, pose, headY, headR, frame));
  }

  // 5. Torso & Outfit
  parts.push(renderOutfit(c, cx, shoulderY, waistY, kneeY, ankleY, shoulderW, waistW, stroke, sw));

  // Head group (drops down onto folded arms for head_on_desk, bows down gently for thinking poses!)
  if (pose === 'head_on_desk') {
    // Folded resting forearms on desk surface
    parts.push(
      `<rect x="${cx - 58}" y="${shoulderY + 28}" width="116" height="22" rx="11" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw}" />`,
      `<g transform="translate(0, 56) rotate(-10 ${cx} ${headY})">`,
      renderBackHair(c, cx, headY, headR, shoulderY, stroke, sw)
    );
  } else if (pose === 'thinking_one_hand' || pose === 'thinking_two_hands') {
    const bowDeg = pose === 'thinking_two_hands' ? 14 : 9;
    parts.push(`<g transform="translate(0, 10) rotate(${bowDeg} ${cx} ${neckTop + 12})">`);
  }

  // 6. Neck
  parts.push(
    `<rect x="${cx - 10}" y="${neckTop - 2}" width="20" height="22" rx="8" fill="${c.skinShadow}" stroke="${stroke}" stroke-width="${sw}" />`,
    `<path d="M${cx - 10} ${neckTop + 6} Q${cx} ${neckTop + 14} ${cx + 10} ${neckTop + 6} L${cx + 10} ${neckTop + 18} L${cx - 10} ${neckTop + 18} Z" fill="${c.skin}" />`
  );

  // 7. Ears
  parts.push(
    `<ellipse cx="${cx - headR + 1}" cy="${headY + 5}" rx="7" ry="10" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.4}" />`,
    `<ellipse cx="${cx + headR - 1}" cy="${headY + 5}" rx="7" ry="10" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.4}" />`
  );

  // 8. Head Base
  const chinY = headY + headR;
  parts.push(
    `<path d="M${cx - headR} ${headY - 4} C${cx - headR} ${headY - headR - 4} ${cx + headR} ${headY - headR - 4} ${cx + headR} ${headY - 4} C${cx + headR} ${headY + headR * 0.72} ${cx + headR * 0.52} ${chinY} ${cx} ${chinY} C${cx - headR * 0.52} ${chinY} ${cx - headR} ${headY + headR * 0.72} ${cx - headR} ${headY - 4} Z" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw}" />`
  );

  // Subtle jaw/side shadow
  parts.push(
    `<path d="M${cx - headR + 3} ${headY + 4} C${cx - headR + 3} ${headY + headR * 0.65} ${cx - headR * 0.48} ${chinY - 3} ${cx} ${chinY - 2} C${cx - headR * 0.32} ${chinY - 6} ${cx - headR + 10} ${headY + headR * 0.5} ${cx - headR + 10} ${headY + 4} Z" fill="${c.skinShadow}" opacity="0.38" />`
  );

  // 9. Cheek Blush
  if (c.blush && c.blush !== 'none') {
    parts.push(
      `<ellipse cx="${cx - 21}" cy="${headY + 14}" rx="8" ry="4.5" fill="${c.blush}" opacity="0.32" />`,
      `<ellipse cx="${cx + 21}" cy="${headY + 14}" rx="8" ry="4.5" fill="${c.blush}" opacity="0.32" />`
    );
  }

  // 10. Age Lines (Mid / Elder)
  if (isMid || isElder) {
    parts.push(
      `<path d="M${cx - 12} ${headY - 19} Q${cx} ${headY - 21} ${cx + 12} ${headY - 19}" fill="none" stroke="${c.skinShadow}" stroke-width="1.6" stroke-linecap="round" opacity="0.7" />`
    );
  }
  if (isElder) {
    parts.push(
      `<path d="M${cx - 10} ${headY - 14} Q${cx} ${headY - 16} ${cx + 10} ${headY - 14}" fill="none" stroke="${c.skinShadow}" stroke-width="1.5" stroke-linecap="round" opacity="0.65" />`,
      `<path d="M${cx - 23} ${headY + 14} Q${cx - 26} ${headY + 21} ${cx - 19} ${headY + 25}" fill="none" stroke="${c.skinShadow}" stroke-width="1.4" stroke-linecap="round" opacity="0.6" />`,
      `<path d="M${cx + 23} ${headY + 14} Q${cx + 26} ${headY + 21} ${cx + 19} ${headY + 25}" fill="none" stroke="${c.skinShadow}" stroke-width="1.4" stroke-linecap="round" opacity="0.6" />`
    );
  }

  // 11. Pottu / Vibhuti (Cultural Forehead Marks)
  if (c.pottu === 'dot_red') {
    parts.push(`<circle cx="${cx}" cy="${headY - 9}" r="3.2" fill="#DC2626" />`);
  } else if (c.pottu === 'dot_black') {
    parts.push(`<circle cx="${cx}" cy="${headY - 9}" r="2.8" fill="#18181D" />`);
  } else if (c.pottu === 'vibhuti') {
    parts.push(
      `<line x1="${cx - 13}" y1="${headY - 13}" x2="${cx + 13}" y2="${headY - 13}" stroke="#F8FAFC" stroke-width="2" stroke-linecap="round" />`,
      `<line x1="${cx - 11}" y1="${headY - 9.5}" x2="${cx + 11}" y2="${headY - 9.5}" stroke="#F8FAFC" stroke-width="2" stroke-linecap="round" />`,
      `<circle cx="${cx}" cy="${headY - 6}" r="2.2" fill="#DC2626" />`
    );
  }

  // 12. Facial Features (Eyes, Brows, Nose, Mouth w/ Lip-Sync, Tears, Smooth Eyelid Closing, Facial Hair, Glasses)
  parts.push(renderFace(c, cx, headY, stroke, eyesClosedProgress, frame, isTalking));

  // 13. Front Hair & Headwear (Hijab / Topi / Nurse Cap)
  parts.push(renderFrontHairAndHeadwear(c, cx, headY, headR, shoulderY, stroke, sw));

  if (pose === 'head_on_desk' || pose === 'thinking_one_hand' || pose === 'thinking_two_hands') {
    parts.push(`</g>`);
  }

  // Foreground arms drawn over torso/head for chest-clutching, thinking hands on head, dialing phone, writing, hand-on-heart!
  if (isForegroundArmPose) {
    parts.push(renderArms(c, cx, shoulderY, waistY, shoulderW, stroke, sw, pose, headY, headR, frame));
  }

  // 14. Foreground Props (Umbrella, Books, Cane, Lotus Tray, Tea Cup, Smartphone, Handbag, etc.)
  if (
    pose !== 'head_on_desk' &&
    pose !== 'lying_down' &&
    pose !== 'phone_ear' &&
    pose !== 'phone_dialing' &&
    pose !== 'pointing' &&
    pose !== 'reaching_comfort' &&
    pose !== 'holding_hand' &&
    pose !== 'sitting_typing' &&
    pose !== 'sitting_writing' &&
    pose !== 'chest_pain_seated' &&
    pose !== 'thinking_one_hand' &&
    pose !== 'thinking_two_hands' &&
    pose !== 'hand_on_heart' &&
    pose !== 'open_palms'
  ) {
    parts.push(renderForegroundProp(c, cx, shoulderY, waistY, groundY, shoulderW, stroke, sw));
  }

  if (pose === 'lying_down' || pose === 'head_on_desk' || pose === 'running' || isSeatedPose) {
    parts.push(`</g>`);
  }

  parts.push(`</g>`);
  return parts.join('\n');
}

export function renderCharacterSvgDocument(charData, options = {}) {
  const inner = renderCharacterSvgInner(charData, options);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 400" width="260" height="400">${inner}</svg>`;
}

function renderBackHair(c, cx, headY, headR, shoulderY, stroke, sw) {
  if (c.headwear === 'hijab') {
    const hCol = c.hairAccessoryColor && c.hairAccessoryColor !== 'none' ? c.hairAccessoryColor : '#CBD5E1';
    return `<path d="M${cx - headR - 7} ${headY - 6} C${cx - headR - 10} ${headY - headR - 14} ${cx + headR + 10} ${headY - headR - 14} ${cx + headR + 7} ${headY - 6} L${cx + headR + 12} ${shoulderY + 26} Q${cx} ${shoulderY + 46} ${cx - headR - 12} ${shoulderY + 26} Z" fill="${hCol}" stroke="${stroke}" stroke-width="${sw}" />`;
  }
  if (!c.hair || c.hair === 'none' || c.hairStyle === 'shaved') return '';

  const h = c.hair;
  const acc = c.hairAccessoryColor && c.hairAccessoryColor !== 'none' ? c.hairAccessoryColor : '#3B82F6';

  switch (c.hairStyle) {
    case 'twin_braids':
      return `
        <g>
          <path d="M${cx - headR + 2} ${headY - 8} C${cx - headR - 6} ${headY + 34} ${cx - headR - 10} ${shoulderY + 24} ${cx - headR - 4} ${shoulderY + 56}" fill="none" stroke="${h}" stroke-width="14" stroke-linecap="round" />
          <path d="M${cx - headR + 2} ${headY - 8} C${cx - headR - 6} ${headY + 34} ${cx - headR - 10} ${shoulderY + 24} ${cx - headR - 4} ${shoulderY + 56}" fill="none" stroke="${stroke}" stroke-width="17" stroke-linecap="round" opacity="0.18" />
          <path d="M${cx + headR - 2} ${headY - 8} C${cx + headR + 6} ${headY + 34} ${cx + headR + 10} ${shoulderY + 24} ${cx + headR + 4} ${shoulderY + 56}" fill="none" stroke="${h}" stroke-width="14" stroke-linecap="round" />
          <circle cx="${cx - headR - 5}" cy="${shoulderY + 46}" r="5" fill="${acc}" stroke="${stroke}" stroke-width="2" />
          <circle cx="${cx + headR + 5}" cy="${shoulderY + 46}" r="5" fill="${acc}" stroke="${stroke}" stroke-width="2" />
        </g>`;
    case 'wavy_shoulder':
      return `<path d="M${cx - headR - 6} ${headY - 12} C${cx - headR - 14} ${headY + 28} ${cx - headR - 12} ${shoulderY + 18} ${cx - headR + 2} ${shoulderY + 32} L${cx + headR - 2} ${shoulderY + 32} C${cx + headR + 12} ${shoulderY + 18} ${cx + headR + 14} ${headY + 28} ${cx + headR + 6} ${headY - 12} Z" fill="${h}" stroke="${stroke}" stroke-width="${sw}" />`;
    case 'low_bun':
      return `
        <g>
          <circle cx="${cx + headR - 4}" cy="${headY + 22}" r="16" fill="${h}" stroke="${stroke}" stroke-width="${sw}" />
          ${c.hairAccessory === 'hairpin' ? `<line x1="${cx + headR - 14}" y1="${headY + 14}" x2="${cx + headR + 8}" y2="${headY + 28}" stroke="${acc}" stroke-width="3.5" stroke-linecap="round" />` : ''}
          ${c.hairAccessory === 'jasmine' ? `<circle cx="${cx + headR - 10}" cy="${headY + 15}" r="4" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.2" /><circle cx="${cx + headR - 2}" cy="${headY + 12}" r="4" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.2" /><circle cx="${cx + headR + 5}" cy="${headY + 16}" r="4" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.2" />` : ''}
        </g>`;
    case 'high_ponytail':
      return `
        <g>
          <path d="M${cx + 16} ${headY - headR + 4} C${cx + headR + 22} ${headY - headR + 2} ${cx + headR + 24} ${headY + 24} ${cx + headR + 10} ${shoulderY + 20} C${cx + headR + 6} ${headY + 14} ${cx + headR + 4} ${headY - 8} ${cx + 14} ${headY - 18} Z" fill="${h}" stroke="${stroke}" stroke-width="${sw}" />
          <ellipse cx="${cx + 22}" cy="${headY - headR + 12}" rx="6" ry="8" fill="${acc}" stroke="${stroke}" stroke-width="2" />
        </g>`;
    case 'pigtails':
      return `
        <g>
          <circle cx="${cx - headR - 10}" cy="${headY + 4}" r="14" fill="${h}" stroke="${stroke}" stroke-width="${sw}" />
          <circle cx="${cx + headR + 10}" cy="${headY + 4}" r="14" fill="${h}" stroke="${stroke}" stroke-width="${sw}" />
          <circle cx="${cx - headR - 1}" cy="${headY - 4}" r="5" fill="${acc}" stroke="${stroke}" stroke-width="1.8" />
          <circle cx="${cx + headR + 1}" cy="${headY - 4}" r="5" fill="${acc}" stroke="${stroke}" stroke-width="1.8" />
        </g>`;
    case 'single_braid':
      return `
        <g>
          <path d="M${cx + 14} ${headY + 14} C${cx + headR + 4} ${shoulderY + 8} ${cx + headR - 2} ${shoulderY + 34} ${cx + headR - 8} ${shoulderY + 58}" fill="none" stroke="${h}" stroke-width="15" stroke-linecap="round" />
          ${c.hairAccessory === 'jasmine' ? `<circle cx="${cx + headR - 2}" cy="${headY + 26}" r="4" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.2" /><circle cx="${cx + headR + 2}" cy="${headY + 33}" r="4" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.2" />` : `<circle cx="${cx + headR - 7}" cy="${shoulderY + 50}" r="5" fill="${acc}" stroke="${stroke}" stroke-width="2" />`}
        </g>`;
    case 'bob':
      return `<path d="M${cx - headR - 5} ${headY - 8} C${cx - headR - 8} ${headY + 20} ${cx - headR - 4} ${headY + headR + 8} ${cx - headR + 10} ${headY + headR + 8} L${cx + headR - 10} ${headY + headR + 8} C${cx + headR + 4} ${headY + headR + 8} ${cx + headR + 8} ${headY + 20} ${cx + headR + 5} ${headY - 8} Z" fill="${h}" stroke="${stroke}" stroke-width="${sw}" />`;
    default:
      return '';
  }
}

function renderLegsAndShoes(c, cx, waistY, kneeY, ankleY, groundY, waistW, stroke, sw) {
  const legSpread = 14;
  const legW = 14;
  const isBarefoot = c.shoes === 'barefoot';
  const shoeCol = isBarefoot ? c.skin : c.shoes || '#1E293B';

  // Full-length skirt/sarong/saree/jubbah/monk_robe covers legs down to ankle
  const longGarments = [
    'saree', 'shirt_sarong_check', 'national_sarong', 'jubbah', 'monk_robe',
    'lama_sari', 'redda_hatte', 'tee_skirt', 'apron_dress'
  ];
  const isLong = longGarments.includes(c.outfitStyle);

  let html = '';
  if (!isLong) {
    const isShorts = c.outfitStyle === 'boy_uniform_shorts' || c.outfitStyle === 'tee_shorts';
    const isFrock = c.outfitStyle === 'school_frock' || c.outfitStyle === 'casual_frock' || c.outfitStyle === 'nurse_uniform';
    const pantCol = (isShorts || isFrock) ? c.skin : (c.outfitSecondary || '#1E293B');

    // Left & Right Legs
    html += `<rect x="${cx - legSpread - legW / 2}" y="${waistY + 6}" width="${legW}" height="${ankleY - waistY}" rx="6" fill="${pantCol}" stroke="${stroke}" stroke-width="${sw}" />`;
    html += `<rect x="${cx + legSpread - legW / 2}" y="${waistY + 6}" width="${legW}" height="${ankleY - waistY}" rx="6" fill="${pantCol}" stroke="${stroke}" stroke-width="${sw}" />`;

    // White socks for school uniform
    if (c.outfitStyle === 'school_frock' || c.outfitStyle === 'boy_uniform_shorts') {
      html += `<rect x="${cx - legSpread - legW / 2}" y="${ankleY - 22}" width="${legW}" height="24" rx="4" fill="#F8FAFC" stroke="${stroke}" stroke-width="${sw - 0.5}" />`;
      html += `<rect x="${cx + legSpread - legW / 2}" y="${ankleY - 22}" width="${legW}" height="24" rx="4" fill="#F8FAFC" stroke="${stroke}" stroke-width="${sw - 0.5}" />`;
    }
  } else {
    // Subtle ankles peeking below long garment
    html += `<rect x="${cx - legSpread - 6}" y="${ankleY - 12}" width="12" height="16" rx="4" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.6}" />`;
    html += `<rect x="${cx + legSpread - 6}" y="${ankleY - 12}" width="12" height="16" rx="4" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.6}" />`;
  }

  // Feet / Shoes
  html += `<ellipse cx="${cx - legSpread - 2}" cy="${groundY - 7}" rx="13" ry="7.5" fill="${shoeCol}" stroke="${stroke}" stroke-width="${sw - 0.3}" />`;
  html += `<ellipse cx="${cx + legSpread + 4}" cy="${groundY - 7}" rx="13" ry="7.5" fill="${shoeCol}" stroke="${stroke}" stroke-width="${sw - 0.3}" />`;
  return html;
}

function renderArms(c, cx, shoulderY, waistY, shoulderW, stroke, sw, pose = 'standing', headY = 108, headR = 40, frame = 0) {
  const sleeveCol = c.outfitStyle === 'saree' ? c.outfitSecondary : c.outfitPrimary;
  const armLen = waistY - shoulderY + 14;
  const longSleeve = ['jubbah', 'hoodie_trousers', 'jacket_tee', 'blazer_office', 'lab_coat', 'office_tie', 'kurta_leggings'].includes(c.outfitStyle);
  const armFill = longSleeve ? sleeveCol : c.skin;

  const lx = cx - shoulderW - 4;
  const rx = cx + shoulderW + 4;

  if (pose === 'sitting_typing') {
    const tapL = Math.sin(frame * 0.75) * 3.5;
    const tapR = Math.cos(frame * 0.75) * 3.5;
    return `
      <g>
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 10} ${shoulderY + 34} ${cx - 14} ${shoulderY + 42 + tapL}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 4} ${shoulderY + 22} ${lx - 5} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${cx - 14}" cy="${shoulderY + 42 + tapL}" r="7" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 10} ${shoulderY + 34} ${cx + 14} ${shoulderY + 42 + tapR}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 4} ${shoulderY + 22} ${rx + 5} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${cx + 14}" cy="${shoulderY + 42 + tapR}" r="7" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
      </g>`;
  }

  if (pose === 'sitting_writing') {
    const scribbleX = Math.sin(frame * 0.85) * 4.5;
    const scribbleY = Math.cos(frame * 0.65) * 2.5;
    return `
      <g>
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 10} ${shoulderY + 36} ${cx - 10} ${shoulderY + 46}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 4} ${shoulderY + 22} ${lx - 5} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${cx - 10}" cy="${shoulderY + 46}" r="7" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 14} ${shoulderY + 34} ${cx + 22 + scribbleX} ${shoulderY + 44 + scribbleY}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 4} ${shoulderY + 22} ${rx + 5} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <line x1="${cx + 18 + scribbleX}" y1="${shoulderY + 52 + scribbleY}" x2="${cx + 34 + scribbleX}" y2="${shoulderY + 30 + scribbleY}" stroke="#1D4ED8" stroke-width="4" stroke-linecap="round" />
        <circle cx="${cx + 22 + scribbleX}" cy="${shoulderY + 44 + scribbleY}" r="7" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
      </g>`;
  }

  if (pose === 'chest_pain_seated') {
    const tremor = Math.sin(frame * 0.9) * 1.8;
    return `
      <g>
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 14} ${shoulderY + 38} ${cx - 6 + tremor} ${shoulderY + 34}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 6} ${shoulderY + 22} ${lx - 8} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${cx - 6 + tremor}" cy="${shoulderY + 34}" r="7.5" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 14} ${shoulderY + 38} ${cx + 6 + tremor} ${shoulderY + 36}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 6} ${shoulderY + 22} ${rx + 8} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${cx + 6 + tremor}" cy="${shoulderY + 36}" r="7.5" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
      </g>`;
  }

  if (pose === 'thinking_one_hand') {
    const handX = cx + headR - 4;
    const handY = headY + 12;
    return `
      <g>
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 8} ${shoulderY + armLen * 0.5} ${lx - 2} ${shoulderY + armLen}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 4} ${shoulderY + 22} ${lx - 5} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${lx - 2}" cy="${shoulderY + armLen + 2}" r="7" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 28} ${shoulderY + 18} ${handX} ${handY}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 12} ${shoulderY + 18} ${rx + 18} ${shoulderY + 22}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${handX}" cy="${handY}" r="7.5" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
      </g>`;
  }

  if (pose === 'thinking_two_hands') {
    const handLX = cx - headR + 4;
    const handRX = cx + headR - 4;
    const handY = headY + 10;
    return `
      <g>
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 28} ${shoulderY + 16} ${handLX} ${handY}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 12} ${shoulderY + 16} ${lx - 18} ${shoulderY + 22}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${handLX}" cy="${handY}" r="7.5" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 28} ${shoulderY + 16} ${handRX} ${handY}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 12} ${shoulderY + 16} ${rx + 18} ${shoulderY + 22}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${handRX}" cy="${handY}" r="7.5" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
      </g>`;
  }

  if (pose === 'phone_dialing') {
    const tap = Math.sin(frame * 0.9) * 3.5;
    const phoneX = cx + 18;
    const phoneY = shoulderY + 34;
    return `
      <g>
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 4} ${shoulderY + 42} ${phoneX - 8} ${phoneY + 10}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 2} ${shoulderY + 22} ${lx - 3} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <rect x="${phoneX - 7}" y="${phoneY - 12}" width="15" height="26" rx="3.5" transform="rotate(-12 ${phoneX} ${phoneY})" fill="#0F172A" stroke="${stroke}" stroke-width="2" />
        <rect x="${phoneX - 4}" y="${phoneY - 8}" width="9" height="17" rx="1.5" transform="rotate(-12 ${phoneX} ${phoneY})" fill="#38BDF8" opacity="0.9" />
        <circle cx="${phoneX - 7}" cy="${phoneY + 10}" r="7" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 16} ${shoulderY + 34} ${phoneX + 8} ${phoneY + 4 + tap}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 8} ${shoulderY + 20} ${rx + 10} ${shoulderY + 28}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${phoneX + 8}" cy="${phoneY + 4 + tap}" r="7" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
      </g>`;
  }

  if (pose === 'hand_on_heart') {
    return `
      <g>
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 8} ${shoulderY + armLen * 0.5} ${lx - 2} ${shoulderY + armLen}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 4} ${shoulderY + 22} ${lx - 5} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${lx - 2}" cy="${shoulderY + armLen + 2}" r="7" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 14} ${shoulderY + 36} ${cx + 2} ${shoulderY + 32}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 6} ${shoulderY + 22} ${rx + 8} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${cx + 2}" cy="${shoulderY + 32}" r="7.5" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
      </g>`;
  }

  if (pose === 'open_palms') {
    const sway = Math.sin(frame / 14) * 3;
    return `
      <g>
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 18} ${shoulderY + 36} ${lx - 24} ${shoulderY + 48 + sway}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 8} ${shoulderY + 22} ${lx - 12} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${lx - 24}" cy="${shoulderY + 48 + sway}" r="7.5" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 18} ${shoulderY + 36} ${rx + 24} ${shoulderY + 48 - sway}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 8} ${shoulderY + 22} ${rx + 12} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${rx + 24}" cy="${shoulderY + 48 - sway}" r="7.5" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
      </g>`;
  }

  const leftArm = `
    <g>
      <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 8} ${shoulderY + armLen * 0.5} ${lx - 2} ${shoulderY + armLen}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
      <path d="M${lx + 6} ${shoulderY + 8} Q${lx - 4} ${shoulderY + 22} ${lx - 5} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
      <circle cx="${lx - 2}" cy="${shoulderY + armLen + 2}" r="7" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
    </g>`;

  if (pose === 'phone_ear') {
    const earX = cx + headR + 2;
    const earY = headY + 10;
    const phoneArm = `
      <g>
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 26} ${shoulderY + 26} ${earX + 6} ${earY + 6}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 10} ${shoulderY + 20} ${rx + 16} ${shoulderY + 24}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <rect x="${earX - 3}" y="${earY - 14}" width="11" height="22" rx="3" transform="rotate(-14 ${earX + 2} ${earY - 3})" fill="#0F172A" stroke="${stroke}" stroke-width="2" />
        <rect x="${earX - 1}" y="${earY - 10}" width="7" height="14" rx="1.5" transform="rotate(-14 ${earX + 2} ${earY - 3})" fill="#38BDF8" opacity="0.85" />
        <circle cx="${earX + 6}" cy="${earY + 5}" r="7.5" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
      </g>`;
    return leftArm + phoneArm;
  }

  if (pose === 'pointing') {
    const tipX = rx + 46;
    const tipY = shoulderY + 36;
    const pointArm = `
      <g>
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 22} ${shoulderY + 26} ${tipX - 8} ${tipY}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 10} ${shoulderY + 18} ${rx + 16} ${shoulderY + 22}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${tipX - 8}" cy="${tipY}" r="7" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
        <line x1="${tipX - 3}" y1="${tipY}" x2="${tipX + 12}" y2="${tipY + 4}" stroke="${c.skin}" stroke-width="5.5" stroke-linecap="round" />
        <line x1="${tipX - 3}" y1="${tipY}" x2="${tipX + 12}" y2="${tipY + 4}" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" opacity="0.55" />
      </g>`;
    return leftArm + pointArm;
  }

  if (pose === 'reaching_comfort') {
    const tapY = Math.sin(frame * 0.45) * 3;
    const tipX = rx + 50;
    const tipY = shoulderY + 14 + tapY;
    const reachArm = `
      <g>
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 24} ${shoulderY + 18} ${tipX} ${tipY}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 12} ${shoulderY + 14} ${rx + 18} ${shoulderY + 16}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${tipX}" cy="${tipY}" r="8" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
      </g>`;
    return leftArm + reachArm;
  }

  if (pose === 'holding_hand') {
    const holdX = rx + 42;
    const holdY = shoulderY + 46;
    const holdArm = `
      <g>
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 20} ${shoulderY + 30} ${holdX} ${holdY}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
        <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 10} ${shoulderY + 20} ${rx + 16} ${shoulderY + 26}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
        <circle cx="${holdX}" cy="${holdY}" r="7.5" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
      </g>`;
    return leftArm + holdArm;
  }

  const rightArm = `
    <g>
      <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 8} ${shoulderY + armLen * 0.5} ${rx + 2} ${shoulderY + armLen}" fill="none" stroke="${armFill}" stroke-width="13" stroke-linecap="round" />
      <path d="M${rx - 6} ${shoulderY + 8} Q${rx + 4} ${shoulderY + 22} ${rx + 5} ${shoulderY + 30}" fill="none" stroke="${sleeveCol}" stroke-width="16" stroke-linecap="round" />
      <circle cx="${rx + 2}" cy="${shoulderY + armLen + 2}" r="7" fill="${c.skin}" stroke="${stroke}" stroke-width="${sw - 0.5}" />
    </g>`;

  return leftArm + rightArm;
}

function renderOutfit(c, cx, shoulderY, waistY, kneeY, ankleY, shoulderW, waistW, stroke, sw) {
  const p = c.outfitPrimary;
  const s = c.outfitSecondary;
  const a = c.outfitAccent;

  switch (c.outfitStyle) {
    case 'school_frock':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW} ${waistY} L${cx + waistW + 22} ${kneeY + 26} Q${cx} ${kneeY + 34} ${cx - waistW - 22} ${kneeY + 26} L${cx - waistW} ${waistY} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <line x1="${cx - waistW}" y1="${waistY}" x2="${cx + waistW}" y2="${waistY}" stroke="#CBD5E1" stroke-width="3" />
        <path d="M${cx - 12} ${shoulderY + 2} L${cx} ${shoulderY + 18} L${cx + 12} ${shoulderY + 2}" fill="#FFFFFF" stroke="${stroke}" stroke-width="2.2" />
        <polygon points="${cx - 4},${shoulderY + 14} ${cx + 4},${shoulderY + 14} ${cx + 6},${waistY - 10} ${cx},${waistY - 2} ${cx - 6},${waistY - 10}" fill="${s}" stroke="${stroke}" stroke-width="1.8" />
        <line x1="${cx - 10}" y1="${waistY + 6}" x2="${cx - 16}" y2="${kneeY + 25}" stroke="#DCE4EE" stroke-width="2" />
        <line x1="${cx + 10}" y1="${waistY + 6}" x2="${cx + 16}" y2="${kneeY + 25}" stroke="#DCE4EE" stroke-width="2" />`;

    case 'saree':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW} ${waistY} L${cx - waistW} ${waistY} Z" fill="${s}" stroke="${stroke}" stroke-width="${sw}" />
        <path d="M${cx - waistW - 2} ${waistY - 2} L${cx + waistW + 2} ${waistY - 2} L${cx + waistW + 10} ${ankleY - 2} Q${cx} ${ankleY + 6} ${cx - waistW - 10} ${ankleY - 2} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <path d="M${cx - waistW - 10} ${ankleY - 14} Q${cx} ${ankleY - 6} ${cx + waistW + 10} ${ankleY - 14} L${cx + waistW + 10} ${ankleY - 2} Q${cx} ${ankleY + 6} ${cx - waistW - 10} ${ankleY - 2} Z" fill="${a}" opacity="0.9" />
        <path d="M${cx - shoulderW + 4} ${shoulderY + 2} L${cx - shoulderW + 22} ${shoulderY + 2} L${cx + waistW + 4} ${waistY + 14} L${cx + waistW - 14} ${waistY + 20} Z" fill="${p}" stroke="${stroke}" stroke-width="2.4" />
        <line x1="${cx - shoulderW + 8}" y1="${shoulderY + 3}" x2="${cx + waistW - 4}" y2="${waistY + 16}" stroke="${a}" stroke-width="3.5" />`;

    case 'shirt_sarong_check':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW + 2} ${waistY + 4} L${cx - waistW - 2} ${waistY + 4} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <line x1="${cx}" y1="${shoulderY + 10}" x2="${cx}" y2="${waistY + 2}" stroke="#CBD5E1" stroke-width="2" />
        <path d="M${cx - waistW - 2} ${waistY} L${cx + waistW + 2} ${waistY} L${cx + waistW + 5} ${ankleY - 4} Q${cx} ${ankleY + 2} ${cx - waistW - 5} ${ankleY - 4} Z" fill="${s}" stroke="${stroke}" stroke-width="${sw}" />
        <line x1="${cx - 12}" y1="${waistY + 2}" x2="${cx - 13}" y2="${ankleY - 4}" stroke="${a}" stroke-width="2.5" opacity="0.6" />
        <line x1="${cx + 12}" y1="${waistY + 2}" x2="${cx + 13}" y2="${ankleY - 4}" stroke="${a}" stroke-width="2.5" opacity="0.6" />
        <line x1="${cx - waistW - 2}" y1="${waistY + 28}" x2="${cx + waistW + 2}" y2="${waistY + 28}" stroke="${a}" stroke-width="2.5" opacity="0.6" />
        <line x1="${cx - waistW - 3}" y1="${waistY + 62}" x2="${cx + waistW + 3}" y2="${waistY + 62}" stroke="${a}" stroke-width="2.5" opacity="0.6" />
        <line x1="${cx - waistW - 4}" y1="${waistY + 96}" x2="${cx + waistW + 4}" y2="${waistY + 96}" stroke="${a}" stroke-width="2.5" opacity="0.6" />`;

    case 'monk_robe':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 2} ${cx + shoulderW} ${shoulderY + 10} L${cx + waistW + 8} ${ankleY - 2} Q${cx} ${ankleY + 5} ${cx - waistW - 8} ${ankleY - 2} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <path d="M${cx - shoulderW + 2} ${shoulderY + 4} Q${cx + 4} ${shoulderY + 34} ${cx + waistW + 4} ${waistY + 12} L${cx + waistW + 6} ${waistY + 36} Q${cx - 6} ${waistY + 18} ${cx - shoulderW} ${shoulderY + 28} Z" fill="${s}" stroke="${stroke}" stroke-width="2.4" />
        <path d="M${cx + 10} ${shoulderY + 2} L${cx + shoulderW} ${shoulderY + 6} L${cx + shoulderW} ${shoulderY + 22} Q${cx + 18} ${shoulderY + 18} ${cx + 10} ${shoulderY + 2} Z" fill="${c.skin}" />`;

    case 'jubbah':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW + 10} ${ankleY - 4} Q${cx} ${ankleY + 4} ${cx - waistW - 10} ${ankleY - 4} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <path d="M${cx - 10} ${shoulderY + 2} L${cx} ${shoulderY + 26} L${cx + 10} ${shoulderY + 2}" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round" />`;

    case 'national_sarong':
      return `
        <path d="M${cx - waistW - 2} ${waistY} L${cx + waistW + 2} ${waistY} L${cx + waistW + 4} ${ankleY - 4} Q${cx} ${ankleY + 2} ${cx - waistW - 4} ${ankleY - 4} Z" fill="${s}" stroke="${stroke}" stroke-width="${sw}" />
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW + 4} ${waistY + 22} L${cx - waistW - 4} ${waistY + 22} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <line x1="${cx}" y1="${shoulderY + 4}" x2="${cx}" y2="${shoulderY + 28}" stroke="${a}" stroke-width="2.5" />`;

    case 'redda_hatte':
    case 'lama_sari':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW} ${waistY + 2} L${cx - waistW} ${waistY + 2} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <path d="M${cx - waistW - 2} ${waistY} L${cx + waistW + 2} ${waistY} L${cx + waistW + 12} ${ankleY - 2} Q${cx} ${ankleY + 5} ${cx - waistW - 12} ${ankleY - 2} Z" fill="${s}" stroke="${stroke}" stroke-width="${sw}" />
        <path d="M${cx - waistW} ${waistY} Q${cx} ${waistY + 12} ${cx + waistW} ${waistY}" fill="none" stroke="${a}" stroke-width="4" />`;

    case 'kurta_leggings':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW + 8} ${kneeY + 12} Q${cx} ${kneeY + 18} ${cx - waistW - 8} ${kneeY + 12} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <path d="M${cx - waistW - 8} ${kneeY + 4} Q${cx} ${kneeY + 10} ${cx + waistW + 8} ${kneeY + 4}" fill="none" stroke="${a}" stroke-width="3.5" />`;

    case 'casual_frock':
    case 'nurse_uniform':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW} ${waistY} L${cx + waistW + 20} ${kneeY + 20} Q${cx} ${kneeY + 28} ${cx - waistW - 20} ${kneeY + 20} L${cx - waistW} ${waistY} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <line x1="${cx - waistW}" y1="${waistY}" x2="${cx + waistW}" y2="${waistY}" stroke="${a}" stroke-width="4" />`;

    case 'apron_dress':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW + 14} ${ankleY - 12} Q${cx} ${ankleY - 4} ${cx - waistW - 14} ${ankleY - 12} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <rect x="${cx - waistW + 4}" y="${shoulderY + 20}" width="${(waistW - 4) * 2}" height="${kneeY - shoulderY + 12}" rx="6" fill="${a}" stroke="${stroke}" stroke-width="2.2" />`;

    case 'tee_skirt':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW} ${waistY + 2} L${cx - waistW} ${waistY + 2} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <path d="M${cx - waistW} ${waistY} L${cx + waistW} ${waistY} L${cx + waistW + 16} ${ankleY - 10} Q${cx} ${ankleY - 2} ${cx - waistW - 16} ${ankleY - 10} Z" fill="${s}" stroke="${stroke}" stroke-width="${sw}" />`;

    case 'boy_uniform_shorts':
    case 'tee_shorts':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW} ${waistY + 4} L${cx - waistW} ${waistY + 4} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <path d="M${cx - waistW} ${waistY} L${cx + waistW} ${waistY} L${cx + waistW + 4} ${kneeY - 4} L${cx + 4} ${kneeY - 4} L${cx} ${waistY + 20} L${cx - 4} ${kneeY - 4} L${cx - waistW - 4} ${kneeY - 4} Z" fill="${s}" stroke="${stroke}" stroke-width="${sw}" />`;

    case 'office_tie':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW} ${waistY + 8} L${cx - waistW} ${waistY + 8} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <polygon points="${cx - 4},${shoulderY + 6} ${cx + 4},${shoulderY + 6} ${cx + 6},${waistY - 6} ${cx},${waistY + 4} ${cx - 6},${waistY - 6}" fill="${a}" stroke="${stroke}" stroke-width="1.8" />
        <rect x="${cx - waistW}" y="${waistY + 2}" width="${waistW * 2}" height="9" fill="#451A03" stroke="${stroke}" stroke-width="2" />`;

    case 'lab_coat':
    case 'blazer_office':
    case 'jacket_tee':
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW + 4} ${waistY + 34} L${cx - waistW - 4} ${waistY + 34} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <polygon points="${cx - 10},${shoulderY + 2} ${cx + 10},${shoulderY + 2} ${cx},${shoulderY + 38}" fill="${a}" stroke="${stroke}" stroke-width="2" />
        <line x1="${cx}" y1="${shoulderY + 36}" x2="${cx}" y2="${waistY + 34}" stroke="${stroke}" stroke-width="2.2" />`;

    case 'hoodie_trousers':
      return `
        <path d="M${cx - shoulderW - 2} ${shoulderY + 4} Q${cx} ${shoulderY - 6} ${cx + shoulderW + 2} ${shoulderY + 4} L${cx + waistW + 4} ${waistY + 14} L${cx - waistW - 4} ${waistY + 14} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <path d="M${cx - 12} ${shoulderY + 4} Q${cx} ${shoulderY + 16} ${cx + 12} ${shoulderY + 4}" fill="none" stroke="${a}" stroke-width="2.5" />
        <rect x="${cx - 18}" y="${waistY - 12}" width="36" height="18" rx="6" fill="${p}" stroke="${stroke}" stroke-width="2" />`;

    default: // office_shirt_trousers, work_shirt_trousers, boy_uniform_trousers, national_trousers
      return `
        <path d="M${cx - shoulderW} ${shoulderY + 4} Q${cx} ${shoulderY - 4} ${cx + shoulderW} ${shoulderY + 4} L${cx + waistW + 2} ${waistY + 10} L${cx - waistW - 2} ${waistY + 10} Z" fill="${p}" stroke="${stroke}" stroke-width="${sw}" />
        <line x1="${cx}" y1="${shoulderY + 6}" x2="${cx}" y2="${waistY + 8}" stroke="${stroke}" stroke-width="1.6" opacity="0.35" />
        <rect x="${cx - waistW}" y="${waistY + 4}" width="${waistW * 2}" height="8" fill="#451A03" stroke="${stroke}" stroke-width="1.8" />`;
  }
}

function renderFace(c, cx, headY, stroke, eyesClosedProgress = 0, frame = 0, isTalking = false) {
  const expr = c.expression || 'happy';
  const eyeY = headY + 2;
  const eyeSep = 15;
  const browY = eyeY - 12;
  const closed = Math.max(0, Math.min(1, eyesClosedProgress));
  let html = '';

  // Eyebrows
  if (expr === 'determined' || expr === 'stressed') {
    html += `<path d="M${cx - eyeSep - 8} ${browY - 2} Q${cx - eyeSep} ${browY} ${cx - eyeSep + 7} ${browY + 3}" fill="none" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round" />`;
    html += `<path d="M${cx + eyeSep - 7} ${browY + 3} Q${cx + eyeSep} ${browY} ${cx + eyeSep + 8} ${browY - 2}" fill="none" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round" />`;
  } else if (expr === 'sad' || expr === 'tired' || expr === 'tearful') {
    html += `<path d="M${cx - eyeSep - 8} ${browY + 3} Q${cx - eyeSep} ${browY} ${cx - eyeSep + 7} ${browY - 2}" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" />`;
    html += `<path d="M${cx + eyeSep - 7} ${browY - 2} Q${cx + eyeSep} ${browY} ${cx + eyeSep + 8} ${browY + 3}" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" />`;
  } else {
    html += `<path d="M${cx - eyeSep - 7} ${browY + 1} Q${cx - eyeSep} ${browY - 3} ${cx - eyeSep + 7} ${browY}" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" />`;
    html += `<path d="M${cx + eyeSep - 7} ${browY} Q${cx + eyeSep} ${browY - 3} ${cx + eyeSep + 7} ${browY + 1}" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round" />`;
  }

  // Eyes (Always open unless eyesClosedProgress > 0 — "peaceful" now renders warm open eyes!)
  if (closed >= 0.92) {
    // Fully closed resting/sleepy eyes (gentle downward curve)
    html += `<path d="M${cx - eyeSep - 6} ${eyeY + 1} Q${cx - eyeSep} ${eyeY + 6} ${cx - eyeSep + 6} ${eyeY + 1}" fill="none" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round" />`;
    html += `<path d="M${cx + eyeSep - 6} ${eyeY + 1} Q${cx + eyeSep} ${eyeY + 6} ${cx + eyeSep + 6} ${eyeY + 1}" fill="none" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round" />`;
  } else {
    const baseRy = expr === 'tired' ? 4.2 : 6.2;
    const eyeRy = Math.max(1.2, baseRy * (1 - closed * 0.85));
    html += `<ellipse cx="${cx - eyeSep}" cy="${eyeY}" rx="5.2" ry="${eyeRy.toFixed(2)}" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.8" />`;
    html += `<ellipse cx="${cx + eyeSep}" cy="${eyeY}" rx="5.2" ry="${eyeRy.toFixed(2)}" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.8" />`;
    if (closed < 0.72) {
      const pupilR = Math.max(1.6, 3.4 * (1 - closed * 0.5));
      html += `<circle cx="${cx - eyeSep}" cy="${eyeY + 0.5}" r="${pupilR.toFixed(2)}" fill="#3B2314" />`;
      html += `<circle cx="${cx + eyeSep}" cy="${eyeY + 0.5}" r="${pupilR.toFixed(2)}" fill="#3B2314" />`;
      html += `<circle cx="${cx - eyeSep - 1.2}" cy="${eyeY - 1.2}" r="1.3" fill="#FFFFFF" />`;
      html += `<circle cx="${cx + eyeSep - 1.2}" cy="${eyeY - 1.2}" r="1.3" fill="#FFFFFF" />`;
    }
    // Tearful glistening waterline + animated falling teardrop beads
    if (expr === 'tearful') {
      const dropY1 = ((frame * 0.9) % 16);
      const dropY2 = (((frame + 9) * 0.9) % 16);
      html += `<ellipse cx="${cx - eyeSep}" cy="${eyeY + 4.5}" rx="4.2" ry="1.8" fill="#BAE6FD" opacity="0.88" />`;
      html += `<ellipse cx="${cx + eyeSep}" cy="${eyeY + 4.5}" rx="4.2" ry="1.8" fill="#BAE6FD" opacity="0.88" />`;
      html += `<circle cx="${cx - eyeSep - 1}" cy="${eyeY + 8 + dropY1}" r="2.6" fill="#7DD3FC" opacity="${(1 - dropY1 / 18).toFixed(2)}" />`;
      html += `<circle cx="${cx + eyeSep + 1}" cy="${eyeY + 8 + dropY2}" r="2.6" fill="#7DD3FC" opacity="${(1 - dropY2 / 18).toFixed(2)}" />`;
    }
  }

  // Nose
  html += `<path d="M${cx - 1} ${eyeY + 8} Q${cx + 2} ${eyeY + 12} ${cx - 2} ${eyeY + 14}" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" />`;

  // Mouth (Animated organic lip-sync whenever isTalking is true!)
  const mouthY = headY + 22;
  if (isTalking) {
    const wave = Math.abs(Math.sin(frame * 0.62) * 0.65 + Math.sin(frame * 1.18) * 0.35);
    const openH = 2.2 + wave * 6.8;
    const openW = 5.8 + wave * 3.6;
    const isSadTalk = expr === 'stressed' || expr === 'tired' || expr === 'sad' || expr === 'tearful';
    const cyM = mouthY + (isSadTalk ? 3 : 2);
    html += `<ellipse cx="${cx}" cy="${cyM.toFixed(1)}" rx="${openW.toFixed(1)}" ry="${openH.toFixed(1)}" fill="#7F1D1D" stroke="${stroke}" stroke-width="2" />`;
    if (openH > 4.2) {
      html += `<ellipse cx="${cx}" cy="${(cyM + openH * 0.42).toFixed(1)}" rx="${(openW * 0.58).toFixed(1)}" ry="${(openH * 0.34).toFixed(1)}" fill="#F87171" />`;
    }
  } else if (expr === 'happy') {
    html += `<path d="M${cx - 10} ${mouthY} Q${cx} ${mouthY + 10} ${cx + 10} ${mouthY}" fill="#FFFFFF" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" />`;
  } else if (expr === 'stressed' || expr === 'tired' || expr === 'sad' || expr === 'tearful') {
    html += `<path d="M${cx - 8} ${mouthY + 4} Q${cx} ${mouthY} ${cx + 8} ${mouthY + 4}" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" />`;
  } else if (expr === 'neutral' || expr === 'determined') {
    html += `<path d="M${cx - 8} ${mouthY + 2} Q${cx} ${mouthY + 4} ${cx + 8} ${mouthY + 1}" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" />`;
  } else {
    // proud / hopeful / shy / peaceful
    html += `<path d="M${cx - 9} ${mouthY + 1} Q${cx} ${mouthY + 7} ${cx + 9} ${mouthY + 1}" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" />`;
  }

  // Facial Hair
  const fhCol = c.facialHair && c.facialHair.includes('white') ? '#E5E7EB' : (c.hair !== 'none' ? c.hair : '#1C1C21');
  if (c.facialHair === 'mustache' || c.facialHair === 'mustache_white') {
    html += `<path d="M${cx - 13} ${mouthY - 2} Q${cx - 6} ${mouthY - 7} ${cx} ${mouthY - 3} Q${cx + 6} ${mouthY - 7} ${cx + 13} ${mouthY - 2} Q${cx} ${mouthY + 1} ${cx - 13} ${mouthY - 2} Z" fill="${fhCol}" stroke="${stroke}" stroke-width="1.2" />`;
  } else if (c.facialHair === 'short_beard') {
    html += `<path d="M${cx - 26} ${headY + 16} C${cx - 22} ${headY + 38} ${cx + 22} ${headY + 38} ${cx + 26} ${headY + 16} C${cx + 18} ${headY + 31} ${cx - 18} ${headY + 31} ${cx - 26} ${headY + 16} Z" fill="${fhCol}" opacity="0.88" />`;
    html += `<path d="M${cx - 11} ${mouthY - 2} Q${cx} ${mouthY - 5} ${cx + 11} ${mouthY - 2}" fill="none" stroke="${fhCol}" stroke-width="3.5" stroke-linecap="round" />`;
  } else if (c.facialHair === 'full_beard' || c.facialHair === 'full_beard_white') {
    html += `<path d="M${cx - 30} ${headY + 12} C${cx - 28} ${headY + 46} ${cx + 28} ${headY + 46} ${cx + 30} ${headY + 12} C${cx + 22} ${headY + 26} ${cx - 22} ${headY + 26} ${cx - 30} ${headY + 12} Z" fill="${fhCol}" stroke="${stroke}" stroke-width="1.8" />`;
    html += `<path d="M${cx - 12} ${mouthY - 2} Q${cx} ${mouthY - 6} ${cx + 12} ${mouthY - 2}" fill="none" stroke="${fhCol}" stroke-width="4" stroke-linecap="round" />`;
  } else if (c.facialHair === 'stubble') {
    html += `<path d="M${cx - 22} ${headY + 22} Q${cx} ${headY + 36} ${cx + 22} ${headY + 22}" fill="none" stroke="${fhCol}" stroke-width="4" opacity="0.22" stroke-linecap="round" />`;
  }

  // Glasses
  if (c.glasses === 'rectangular') {
    html += `
      <rect x="${cx - eyeSep - 10}" y="${eyeY - 7}" width="20" height="13" rx="3" fill="rgba(255,255,255,0.22)" stroke="#5C2D2D" stroke-width="2.2" />
      <rect x="${cx + eyeSep - 10}" y="${eyeY - 7}" width="20" height="13" rx="3" fill="rgba(255,255,255,0.22)" stroke="#5C2D2D" stroke-width="2.2" />
      <line x1="${cx - eyeSep + 10}" y1="${eyeY - 1}" x2="${cx + eyeSep - 10}" y2="${eyeY - 1}" stroke="#5C2D2D" stroke-width="2" />`;
  } else if (c.glasses === 'round') {
    html += `
      <circle cx="${cx - eyeSep}" cy="${eyeY}" r="9.5" fill="rgba(255,255,255,0.22)" stroke="#374151" stroke-width="2" />
      <circle cx="${cx + eyeSep}" cy="${eyeY}" r="9.5" fill="rgba(255,255,255,0.22)" stroke="#374151" stroke-width="2" />
      <line x1="${cx - eyeSep + 9.5}" y1="${eyeY}" x2="${cx + eyeSep - 9.5}" y2="${eyeY}" stroke="#374151" stroke-width="2" />`;
  }

  return html;
}

function renderFrontHairAndHeadwear(c, cx, headY, headR, shoulderY, stroke, sw) {
  let html = '';
  const h = c.hair;
  const hi = c.hairHighlight;
  const acc = c.hairAccessoryColor && c.hairAccessoryColor !== 'none' ? c.hairAccessoryColor : '#EF4444';

  if (c.headwear === 'hijab') {
    const hCol = c.hairAccessoryColor && c.hairAccessoryColor !== 'none' ? c.hairAccessoryColor : '#CBD5E1';
    // Graceful hijab wrap over forehead and chin
    html += `<path d="M${cx - headR - 5} ${headY - 4} C${cx - headR - 2} ${headY - headR - 10} ${cx + headR + 2} ${headY - headR - 10} ${cx + headR + 5} ${headY - 4} Q${cx} ${headY - headR + 14} ${cx - headR - 5} ${headY - 4} Z" fill="${hCol}" stroke="${stroke}" stroke-width="${sw}" />`;
    html += `<path d="M${cx - headR - 4} ${headY + 12} Q${cx} ${headY + headR + 18} ${cx + headR + 4} ${headY + 12} L${cx + headR + 8} ${shoulderY + 20} Q${cx} ${shoulderY + 34} ${cx - headR - 8} ${shoulderY + 20} Z" fill="${hCol}" stroke="${stroke}" stroke-width="${sw}" opacity="0.96" />`;
    return html;
  }

  if (h && h !== 'none' && c.hairStyle !== 'shaved') {
    if (c.hairStyle === 'balding') {
      html += `<path d="M${cx - headR} ${headY - 2} C${cx - headR - 3} ${headY - 20} ${cx - headR + 12} ${headY - 26} ${cx - headR + 14} ${headY - 12} Z" fill="${h}" stroke="${stroke}" stroke-width="2" />`;
      html += `<path d="M${cx + headR} ${headY - 2} C${cx + headR + 3} ${headY - 20} ${cx + headR - 12} ${headY - 26} ${cx + headR - 14} ${headY - 12} Z" fill="${h}" stroke="${stroke}" stroke-width="2" />`;
    } else if (c.hairStyle === 'spiky') {
      html += `<path d="M${cx - headR} ${headY - 6} L${cx - headR + 4} ${headY - headR - 6} L${cx - 14} ${headY - headR - 12} L${cx} ${headY - headR - 6} L${cx + 16} ${headY - headR - 12} L${cx + headR - 4} ${headY - headR - 4} L${cx + headR} ${headY - 6} Q${cx} ${headY - 26} ${cx - headR} ${headY - 6} Z" fill="${h}" stroke="${stroke}" stroke-width="${sw}" />`;
    } else if (c.hairStyle === 'curly_short') {
      html += `<path d="M${cx - headR - 2} ${headY - 6} C${cx - headR - 6} ${headY - headR - 6} ${cx - 10} ${headY - headR - 14} ${cx} ${headY - headR - 10} C${cx + 12} ${headY - headR - 16} ${cx + headR + 6} ${headY - headR - 4} ${cx + headR + 2} ${headY - 6} Q${cx + 16} ${headY - 24} ${cx} ${headY - 20} Q${cx - 16} ${headY - 24} ${cx - headR - 2} ${headY - 6} Z" fill="${h}" stroke="${stroke}" stroke-width="${sw}" />`;
    } else {
      // Clean parted cap hair (suits Nethmi, Amaya, Wimalasiri, Teacher & most cast)
      html += `<path d="M${cx - headR - 1} ${headY - 4} C${cx - headR - 3} ${headY - headR - 12} ${cx + headR + 3} ${headY - headR - 12} ${cx + headR + 1} ${headY - 4} C${cx + headR - 8} ${headY - 24} ${cx + 8} ${headY - 26} ${cx - 4} ${headY - 18} C${cx - 16} ${headY - 26} ${cx - headR + 8} ${headY - 22} ${cx - headR - 1} ${headY - 4} Z" fill="${h}" stroke="${stroke}" stroke-width="${sw}" />`;
      if (hi && hi !== 'none') {
        html += `<path d="M${cx - 18} ${headY - headR + 12} Q${cx} ${headY - headR + 4} ${cx + 18} ${headY - headR + 12}" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round" opacity="0.65" />`;
      }
      if (c.hairStyle === 'side_part_gray_temples') {
        html += `<path d="M${cx - headR} ${headY - 2} L${cx - headR + 6} ${headY - 12}" stroke="#9CA3AF" stroke-width="4" stroke-linecap="round" />`;
        html += `<path d="M${cx + headR} ${headY - 2} L${cx + headR - 6} ${headY - 12}" stroke="#9CA3AF" stroke-width="4" stroke-linecap="round" />`;
      }
    }

    // Hairclip (e.g. Amaya's coral-red clip)
    if (c.hairAccessory === 'clip') {
      html += `<rect x="${cx + 14}" y="${headY - 26}" width="14" height="5" rx="2.5" transform="rotate(14 ${cx + 21} ${headY - 23})" fill="${acc}" stroke="${stroke}" stroke-width="1.6" />`;
    }
  }

  // Headwear (Topi / Nurse Cap)
  if (c.headwear === 'topi_white' || c.headwear === 'topi_gold') {
    const tCol = '#FFFFFF';
    const tTrim = c.headwear === 'topi_gold' ? '#D97706' : '#CBD5E1';
    html += `<path d="M${cx - headR + 6} ${headY - 22} C${cx - headR + 6} ${headY - headR - 16} ${cx + headR - 6} ${headY - headR - 16} ${cx + headR - 6} ${headY - 22} Z" fill="${tCol}" stroke="${stroke}" stroke-width="${sw - 0.3}" />`;
    html += `<line x1="${cx - headR + 8}" y1="${headY - 26}" x2="${cx + headR - 8}" y2="${headY - 26}" stroke="${tTrim}" stroke-width="3" />`;
  } else if (c.headwear === 'nurse_cap') {
    html += `<polygon points="${cx - 22},${headY - headR + 2} ${cx - 14},${headY - headR - 16} ${cx + 14},${headY - headR - 16} ${cx + 22},${headY - headR + 2}" fill="#FFFFFF" stroke="${stroke}" stroke-width="2.4" />`;
    html += `<line x1="${cx - 4}" y1="${headY - headR - 8}" x2="${cx + 4}" y2="${headY - headR - 8}" stroke="#EF4444" stroke-width="2.4" />`;
    html += `<line x1="${cx}" y1="${headY - headR - 12}" x2="${cx}" y2="${headY - headR - 4}" stroke="#EF4444" stroke-width="2.4" />`;
  }

  return html;
}

function renderForegroundProp(c, cx, shoulderY, waistY, groundY, shoulderW, stroke, sw) {
  const rx = cx + shoulderW + 10;
  const handY = waistY + 14;

  switch (c.prop) {
    case 'black_umbrella':
      return `
        <g>
          <line x1="${rx + 2}" y1="${handY - 6}" x2="${rx + 10}" y2="${groundY - 4}" stroke="#1F2937" stroke-width="5" stroke-linecap="round" />
          <path d="M${rx + 2} ${handY - 6} C${rx + 2} ${handY - 18} ${rx - 10} ${handY - 18} ${rx - 10} ${handY - 8}" fill="none" stroke="#78350F" stroke-width="4" stroke-linecap="round" />
          <polygon points="${rx + 4},${handY + 10} ${rx + 12},${handY + 10} ${rx + 11},${groundY - 18} ${rx + 7},${groundY - 18}" fill="#1F2937" stroke="${stroke}" stroke-width="2" />
        </g>`;
    case 'book_red_pen':
    case 'book_stack':
      return `
        <g>
          <rect x="${rx - 12}" y="${handY - 18}" width="24" height="30" rx="3" fill="#2563EB" stroke="${stroke}" stroke-width="2.2" />
          <rect x="${rx - 8}" y="${handY - 14}" width="16" height="6" rx="1" fill="#FEF3C7" />
          ${c.prop === 'book_red_pen' ? `<line x1="${rx + 14}" y1="${handY - 22}" x2="${rx + 6}" y2="${handY - 2}" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round" />` : ''}
        </g>`;
    case 'walking_cane':
      return `
        <g>
          <line x1="${rx + 4}" y1="${handY}" x2="${rx + 4}" y2="${groundY - 3}" stroke="#78350F" stroke-width="5" stroke-linecap="round" />
          <path d="M${rx + 4} ${handY} C${rx + 4} ${handY - 12} ${rx + 16} ${handY - 12} ${rx + 16} ${handY - 2}" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round" />
        </g>`;
    case 'lotus_tray':
      return `
        <g>
          <ellipse cx="${rx - 4}" cy="${handY + 2}" rx="18" ry="6" fill="#D97706" stroke="${stroke}" stroke-width="2" />
          <circle cx="${rx - 10}" cy="${handY - 3}" r="5" fill="#EC4899" stroke="${stroke}" stroke-width="1.5" />
          <circle cx="${rx}" cy="${handY - 5}" r="5.5" fill="#F472B6" stroke="${stroke}" stroke-width="1.5" />
          <circle cx="${rx + 8}" cy="${handY - 2}" r="4.5" fill="#FFFFFF" stroke="${stroke}" stroke-width="1.5" />
        </g>`;
    case 'tea_cup':
      return `
        <g>
          <rect x="${rx - 8}" y="${handY - 10}" width="16" height="14" rx="3" fill="#FFFFFF" stroke="${stroke}" stroke-width="2" />
          <path d="M${rx + 8} ${handY - 7} Q${rx + 14} ${handY - 3} ${rx + 8} ${handY + 1}" fill="none" stroke="${stroke}" stroke-width="2" />
          <path d="M${rx - 2} ${handY - 14} Q${rx} ${handY - 20} ${rx - 2} ${handY - 25}" fill="none" stroke="#94A3B8" stroke-width="1.8" stroke-linecap="round" />
        </g>`;
    case 'cricket_bat':
      return `
        <g>
          <rect x="${rx - 2}" y="${handY - 12}" width="6" height="18" rx="2" fill="#1E293B" stroke="${stroke}" stroke-width="1.8" />
          <rect x="${rx - 6}" y="${handY + 6}" width="14" height="44" rx="3" fill="#FDE68A" stroke="${stroke}" stroke-width="2.2" />
        </g>`;
    case 'clipboard':
      return `
        <g>
          <rect x="${rx - 10}" y="${handY - 16}" width="22" height="28" rx="3" fill="#92400E" stroke="${stroke}" stroke-width="2" />
          <rect x="${rx - 7}" y="${handY - 11}" width="16" height="20" fill="#FFFFFF" />
        </g>`;
    case 'briefcase':
      return `
        <g>
          <rect x="${rx - 12}" y="${handY + 4}" width="28" height="22" rx="4" fill="#451A03" stroke="${stroke}" stroke-width="2.2" />
          <path d="M${rx - 3} ${handY + 4} L${rx - 3} ${handY - 2} L${rx + 7} ${handY - 2} L${rx + 7} ${handY + 4}" fill="none" stroke="#451A03" stroke-width="2.5" />
        </g>`;
    case 'market_bag':
      return `
        <g>
          <path d="M${rx - 10} ${handY + 6} L${rx + 12} ${handY + 6} L${rx + 15} ${handY + 34} L${rx - 13} ${handY + 34} Z" fill="#D97706" stroke="${stroke}" stroke-width="2.2" />
          <path d="M${rx - 5} ${handY + 6} Q${rx + 1} ${handY - 6} ${rx + 7} ${handY + 6}" fill="none" stroke="${stroke}" stroke-width="2.2" />
        </g>`;
    case 'ticket_bag':
      return `
        <g>
          <line x1="${cx - shoulderW + 6}" y1="${shoulderY + 6}" x2="${rx - 6}" y2="${waistY + 12}" stroke="#451A03" stroke-width="3.5" />
          <rect x="${rx - 12}" y="${waistY + 8}" width="18" height="18" rx="3" fill="#78350F" stroke="${stroke}" stroke-width="2" />
        </g>`;
    case 'smartphone':
      return `<rect x="${rx - 5}" y="${handY - 14}" width="11" height="18" rx="2.5" fill="#0F172A" stroke="${stroke}" stroke-width="1.8" />`;
    case 'handbag':
      return `
        <g>
          <path d="M${rx - 7} ${handY + 6} Q${rx + 2} ${handY - 10} ${rx + 11} ${handY + 6}" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round" />
          <rect x="${rx - 12}" y="${handY + 6}" width="28" height="24" rx="6" fill="#92400E" stroke="${stroke}" stroke-width="2.4" />
          <path d="M${rx - 12} ${handY + 13} Q${rx + 2} ${handY + 20} ${rx + 16} ${handY + 13}" fill="none" stroke="#F59E0B" stroke-width="2" />
          <circle cx="${rx + 2}" cy="${handY + 17}" r="2.2" fill="#FDE047" />
        </g>`;
    case 'newspaper':
      return `<rect x="${rx - 10}" y="${handY - 12}" width="22" height="24" rx="2" fill="#E5E7EB" stroke="${stroke}" stroke-width="2" />`;
    default:
      return '';
  }
}
