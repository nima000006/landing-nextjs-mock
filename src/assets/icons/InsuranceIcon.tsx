const InsuranceIcon = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 70 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g filter="url(#filter0_d_959_9910)">
        <g clipPath="url(#clip0_959_9910)">
          <rect
            x="4"
            width="67"
            height="67"
            rx="16"
            fill="url(#paint0_linear_959_9910)"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M44.2679 43.9304C43.5607 43.9304 42.9867 44.5044 42.9867 45.2116C42.9867 46.3699 42.0437 47.3129 40.8854 47.3129C39.7255 47.3129 38.7808 46.3699 38.7808 45.2116V37.2166C38.7808 37.0278 38.9337 36.875 39.1224 36.875H42.2463C42.4359 36.875 42.5893 36.718 42.5861 36.5283C42.4458 28.5862 39.4253 23.7559 37.7534 21.6892C37.6213 21.526 37.3775 21.526 37.2455 21.6891C35.5746 23.7532 32.5514 28.5836 32.4112 36.5283C32.4078 36.718 32.5614 36.875 32.751 36.875H35.8766C36.0652 36.875 36.2183 37.0278 36.2183 37.2166V45.2116C36.2183 47.7827 38.3127 49.8754 40.8854 49.8754C43.4565 49.8754 45.5492 47.7827 45.5492 45.2116C45.5492 44.5044 44.9752 43.9304 44.2679 43.9304Z"
            fill="white"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M35.8145 19.4092C36.0311 19.1719 35.8474 18.7788 35.5287 18.8189C28.4149 19.7131 22.5879 25.3829 21.3154 32.9775C21.1548 33.9445 21.4298 34.9302 22.067 35.6835C22.7094 36.4403 23.6438 36.8743 24.633 36.8743H29.5021C29.69 36.8743 29.8425 36.7188 29.8454 36.5311C29.997 26.8581 34.0157 21.3806 35.8145 19.4092Z"
            fill="white"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M53.6838 32.9765C52.4111 25.3853 46.5843 19.7158 39.4708 18.8199C39.1519 18.7797 38.9682 19.1728 39.1849 19.4102C40.9834 21.3819 45.0007 26.8593 45.1536 36.5318C45.1567 36.7196 45.3091 36.8749 45.497 36.8749H50.368C51.3571 36.8749 52.2932 36.4392 52.9356 35.6807C53.5728 34.9291 53.8461 33.9434 53.6838 32.9765Z"
            fill="white"
          />
          <g filter="url(#filter1_i_959_9910)">
            <rect
              x="4"
              width="67"
              height="67"
              rx="16"
              fill="#D9D9D9"
              fillOpacity="0.01"
            />
          </g>
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_959_9910"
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
            result="effect1_dropShadow_959_9910"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_959_9910"
            result="shape"
          />
        </filter>
        <filter
          id="filter1_i_959_9910"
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
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_959_9910" />
        </filter>
        <linearGradient
          id="paint0_linear_959_9910"
          x1="4"
          y1="0"
          x2="71"
          y2="67"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#00A64C" />
          <stop offset="1" stopColor="#004B23" />
        </linearGradient>
        <clipPath id="clip0_959_9910">
          <rect x="4" width="67" height="67" rx="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default InsuranceIcon;
