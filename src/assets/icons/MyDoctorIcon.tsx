const MyDoctorIcon = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 70 70"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_d_959_9920)">
        <g clipPath="url(#clip0_959_9920)">
          <rect
            x="4"
            width="67"
            height="67"
            rx="10"
            fill="url(#paint0_linear_959_9920)"
          />
          <g filter="url(#filter1_i_959_9920)">
            <rect
              x="4"
              width="67"
              height="67"
              rx="10"
              fill="#D9D9D9"
              fillOpacity="0.01"
            />
          </g>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M47.8647 17.3394C51.2021 18.4422 53.7753 20.9141 55.1099 24.3014C56.3523 27.4588 56.4425 31.098 55.3627 34.5578C51.988 45.1812 38.4834 51.744 37.9092 52.0162C37.7779 52.0807 37.6368 52.111 37.4957 52.111C37.3546 52.111 37.2135 52.0807 37.0822 52.0162C36.5001 51.738 22.7898 45.0542 19.6091 34.5477C17.5651 28.0052 19.8169 19.775 27.1267 17.3414C28.965 16.7527 30.9345 16.6196 32.8257 16.9442C34.5815 17.2466 36.2081 18.3455 37.4937 19.3072C38.8263 18.3051 40.4118 17.2245 42.1638 16.924C44.0804 16.5934 46.05 16.7345 47.8647 17.3394ZM43.6062 34.6526H46.2048C47.0161 34.6526 47.6746 33.9751 47.6746 33.1404C47.6746 32.3057 47.0161 31.6282 46.2048 31.6282H42.7164C42.1697 31.6282 41.668 31.9407 41.4152 32.4387L40.1002 35.0235L36.1728 27.3156C35.9181 26.8196 35.4183 26.5071 34.8716 26.5071C34.3248 26.5071 33.8251 26.8176 33.5704 27.3156L31.3676 31.6282H28.769C27.9576 31.6282 27.2992 32.3057 27.2992 33.1404C27.2992 33.9751 27.9576 34.6526 28.769 34.6526H32.2554C32.8021 34.6526 33.3019 34.3421 33.5566 33.844L34.8696 31.2714L38.8009 38.9834C39.0537 39.4834 39.5554 39.7939 40.1021 39.7939C40.6489 39.7939 41.1506 39.4814 41.4034 38.9814L43.6062 34.6526Z"
            fill="white"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_959_9920"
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
            result="effect1_dropShadow_959_9920"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_959_9920"
            result="shape"
          />
        </filter>
        <filter
          id="filter1_i_959_9920"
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
          <feGaussianBlur stdDeviation="2.79167" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.8 0"
          />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_959_9920" />
        </filter>
        <linearGradient
          id="paint0_linear_959_9920"
          x1="4"
          y1="0"
          x2="71"
          y2="67"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#8FF9A2" />
          <stop offset="1" stopColor="#15BB5D" />
        </linearGradient>
        <clipPath id="clip0_959_9920">
          <rect x="4" width="67" height="67" rx="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default MyDoctorIcon;
