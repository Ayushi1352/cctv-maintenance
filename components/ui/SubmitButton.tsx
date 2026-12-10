import type { SubmitButtonProps } from "@/types/templates.types";
import { Spinner } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/classes";

/** The amber submit button of every form: a spinner and the "sending" words while the dummy request runs */
export const SubmitButton = ({ sending, text, sendingText, className = "" }: SubmitButtonProps) => (
  <button type="submit" disabled={sending} className={`${buttonClass} ${buttonSize} ${className}`}>
    {sending ? <Spinner className="size-4 lg:size-[1.6rem]" /> : null}
    {sending ? sendingText : text}
    {!sending && <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />}
  </button>
);
