export default function Divider() {
  return (
    <div aria-hidden="true" className="w-full overflow-hidden">
      <svg
        viewBox="0 0 680 12"
        preserveAspectRatio="none"
        className="block h-3 w-full text-white/15"
        fill="none"
      >
        <path
          d="M2 6.6 C 118 4.4, 245 8.1, 366 5.9 C 478 3.9, 586 7.4, 678 5.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M14 7.5 C 168 5.8, 326 7.9, 492 5.4 C 574 4.3, 628 6.8, 674 6.2"
          stroke="currentColor"
          strokeWidth="0.65"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
    </div>
  )
}
