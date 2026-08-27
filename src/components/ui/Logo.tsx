type LogoProps = {
  wordmark?: boolean;
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
};

export default function Logo({
  wordmark = true,
  className = "",
  markClassName = "w-9 h-9",
  wordmarkClassName = "",
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 sm:gap-2 ${className}`}>
      <span className={`relative shrink-0 ${markClassName}`}>
        <img
          src="/logo-amqor.svg"
          alt=""
          width={80}
          height={80}
          className="w-full h-full dark:hidden"
        />
        <img
          src="/logo-amqor-dark.svg"
          alt=""
          width={80}
          height={80}
          className="w-full h-full hidden dark:block"
        />
      </span>
      {wordmark && (
        <span
          className={`logo-word font-hand text-[1.25rem] sm:text-[1.5rem] font-bold leading-none tracking-[0.06em] ${wordmarkClassName}`}
          style={{ color: "var(--ink)" }}
        >
          AMQOR
        </span>
      )}
    </span>
  );
}
