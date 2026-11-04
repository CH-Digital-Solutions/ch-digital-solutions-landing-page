import React, { useId } from 'react'

/**
 * HeroWave — Code-generated sculptural white wireframe wave mesh.
 * Recreates the dense, flowing 3D ribbon / particle wireframe wave
 * from the approved reference image with mixed continuous and dotted curves.
 */
export default function HeroWave() {
  const maskId = useId()

  // Ribbon 1: Upper-right sweeping 3D particle fan
  // Starts behind the graph center and sweeps up high into the upper-right corner
  const rightFanCurves = []
  for (let i = 0; i < 22; i++) {
    const t = i / 21
    const yOff = (i - 10.5) * 9.5
    const xOff = i * 6.5
    const opacity = 0.14 + 0.62 * Math.sin(t * Math.PI)
    const isDotted = i % 2 === 0
    const dashArray = i % 4 === 0 ? "1 5" : "1.5 4.5"
    const strokeWidth = isDotted ? 1.05 : 0.85

    rightFanCurves.push({
      d: `M ${720 + xOff} ${460 + yOff * 0.7} C ${940 + xOff * 1.2} ${340 + yOff * 0.9}, ${1180 + xOff} ${140 + yOff * 1.3}, ${1420 + xOff * 0.8} ${180 + yOff * 1.4} S ${1620} ${320 + yOff * 1.5}, 1820 ${160 + yOff * 1.7}`,
      stroke: `rgba(255, 255, 255, ${opacity.toFixed(3)})`,
      width: strokeWidth,
      dashed: isDotted,
      dash: dashArray,
    })
  }

  // Ribbon 2: The sweeping main wave across lower-left through center to right
  const mainRibbonCurves = []
  for (let j = 0; j < 18; j++) {
    const t = j / 17
    const yOff = (j - 8.5) * 8.5
    const opacity = 0.12 + 0.54 * Math.sin(t * Math.PI)
    const isDotted = j % 2 === 1
    const dashArray = j % 3 === 0 ? "1 6" : "1.5 5"
    const strokeWidth = isDotted ? 1.0 : 0.8

    mainRibbonCurves.push({
      d: `M -140 ${450 + yOff * 1.1} C ${120 + j * 4} ${350 + yOff * 0.8}, ${320 + j * 3} ${530 + yOff * 0.9}, ${580 + j * 2} ${430 + yOff * 0.6} S ${960 - j * 3} ${180 + yOff * 0.8}, ${1240} ${310 + yOff * 0.9} S ${1520} ${450 + yOff * 1.1}, 1820 ${250 + yOff * 1.3}`,
      stroke: `rgba(255, 255, 255, ${opacity.toFixed(3)})`,
      width: strokeWidth,
      dashed: isDotted,
      dash: dashArray,
    })
  }

  // Ribbon 3: Left-flank volumetric contour sweeps
  const leftFlankCurves = []
  for (let k = 0; k < 14; k++) {
    const t = k / 13
    const yOff = (k - 6.5) * 11
    const opacity = 0.10 + 0.48 * Math.sin(t * Math.PI)
    const isDotted = k % 2 === 0
    const dashArray = "1 5"

    leftFlankCurves.push({
      d: `M -160 ${570 + yOff * 1.3} C ${50 + k * 5} ${480 + yOff}, ${200 + k * 4} ${320 + yOff * 0.75}, ${410 + k * 3} ${390 + yOff * 0.65} S ${660} ${550 + yOff * 0.8}, 860 ${480 + yOff}`,
      stroke: `rgba(255, 255, 255, ${opacity.toFixed(3)})`,
      width: isDotted ? 1.05 : 0.75,
      dashed: isDotted,
      dash: dashArray,
    })
  }

  const allCurves = [...leftFlankCurves, ...mainRibbonCurves, ...rightFanCurves]

  return (
    <div className="chds-hero__wave-container" aria-hidden="true">
      <svg
        className="chds-hero__wave"
        viewBox="0 0 1700 680"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
      >
        <defs>
          <linearGradient id={`${maskId}-vert`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.02" />
            <stop offset="20%" stopColor="white" stopOpacity="0.95" />
            <stop offset="85%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`${maskId}-horiz`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0.95" />
            <stop offset="15%" stopColor="white" stopOpacity="0.65" />
            <stop offset="50%" stopColor="white" stopOpacity="0.30" />
            <stop offset="80%" stopColor="white" stopOpacity="0.75" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </linearGradient>
          <mask id={`${maskId}-mask`}>
            <rect width="1700" height="680" fill={`url(#${maskId}-vert)`} />
          </mask>
        </defs>

        <g mask={`url(#${maskId}-mask)`}>
          {allCurves.map((curve, idx) => (
            <path
              key={idx}
              d={curve.d}
              stroke={curve.stroke}
              strokeWidth={curve.width}
              strokeDasharray={curve.dashed ? curve.dash : undefined}
              strokeLinecap={curve.dashed ? "round" : "butt"}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
