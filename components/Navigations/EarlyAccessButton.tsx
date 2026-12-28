import styles from "./NavbarControls.module.css";

export default function EarlyAccessButton() {
  return (
    <span className={styles.earlyAccess}>
      <button
        type="button"
        disabled
        className="relative isolate grid cursor-pointer h-10 w-[118px] place-items-center overflow-hidden rounded-full border border-[#a8a8a8] font-display text-[13px] leading-[18px] font-medium tracking-[-0.01em] whitespace-nowrap text-[#fefefe] sm:w-40 sm:text-base"
      >
        <span>Get Early Access</span>
      </button>
    </span>
  );
}
