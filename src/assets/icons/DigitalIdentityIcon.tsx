const DigitalIdentityIcon = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 70 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g filter="url(#filter0_d_959_9883)">
        <rect
          x="4"
          width="67"
          height="67"
          rx="15"
          fill="url(#paint0_linear_959_9883)"
          shapeRendering="crispEdges"
        />
        <g filter="url(#filter1_i_959_9883)">
          <rect x="4" width="67" height="67" rx="15" fill="#D9D9D9" fillOpacity="0.01" />
        </g>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M28.8907 20.0532H44.9627C49.3907 20.0532 52.5067 23.3332 52.5067 27.9252V39.0773C52.5067 43.6693 49.3907 46.9493 44.9627 46.9493H28.8907C24.4627 46.9493 21.3467 43.6693 21.3467 39.0773V27.9252C21.3467 23.3332 24.4627 20.0532 28.8907 20.0532ZM40.3559 32.3057H46.1074C46.852 32.3057 47.4555 31.7022 47.4555 30.9576C47.4555 30.2114 46.852 29.6079 46.1074 29.6079H40.3559C39.6114 29.6079 39.0062 30.2114 39.0062 30.9576C39.0062 31.7022 39.6114 32.3057 40.3559 32.3057ZM42.5273 38.3885H46.1074C46.852 38.3885 47.4555 37.7849 47.4555 37.0404C47.4555 36.2942 46.852 35.6907 46.1074 35.6907H42.5273C41.7827 35.6907 41.1792 36.2942 41.1792 37.0404C41.1792 37.7849 41.7827 38.3885 42.5273 38.3885ZM26.9637 40.755L37.4581 40.7402C37.7959 40.7402 38.0681 40.468 38.0681 40.1318C38.0681 37.9211 36.2559 35.6907 32.21 35.6907C28.1642 35.6907 26.3536 37.9276 26.3536 40.1465C26.3536 40.3073 26.4176 40.4631 26.5307 40.5779C26.6455 40.691 26.8013 40.755 26.9637 40.755ZM36.0099 30.0064C36.0099 27.9105 34.306 26.2065 32.21 26.2065C30.1141 26.2065 28.4102 27.9105 28.4102 30.0064C28.4102 32.1023 30.1141 33.8079 32.21 33.8079C34.306 33.8079 36.0099 32.1023 36.0099 30.0064Z"
          fill="white"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_959_9883"
          x="0"
          y="0"
          width="75"
          height="75"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_959_9883"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_959_9883"
            result="shape"
          />
        </filter>
        <filter
          id="filter1_i_959_9883"
          x="4"
          y="0"
          width="67"
          height="67"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.8 0"
          />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_959_9883" />
        </filter>
        <linearGradient
          id="paint0_linear_959_9883"
          x1="4"
          y1="0"
          x2="71"
          y2="67"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#416FFF" />
          <stop offset="1" stopColor="#0E10FF" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default DigitalIdentityIcon;
