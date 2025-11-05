import { Switch } from '@headlessui/react';

interface ToggleProps {
  isChecked: boolean;
  leftLabel: string;
  rightLabel: string;
  onChange: () => void;
}
function classNames(...classes: any) {
  return classes.filter(Boolean).join(' ');
}

export default function Toggle({ isChecked, leftLabel, rightLabel, onChange }: ToggleProps) {
  return (
    <Switch.Group as="div" className="flex items-center justify-center">
      <Switch.Label
        as="span"
        className="mr-3 text-sm flex justify-center gap-2 items-center"
      >
        {/* <DocumentTextIcon width={25} height={25} className={`${!isAudio && 'opacity-50'}`} /> */}
        <span
          className={`font-medium ${isChecked ? 'text-slate-500' : 'text-white'}`}
        >
          {leftLabel}
        </span>{' '}
      </Switch.Label>
      <Switch
        checked={isChecked}
        onChange={onChange} // Toggle isAudio and clear query
        className={classNames(
          isChecked ? 'bg-purple' : 'bg-transparent',
          'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border border-white/[0.12] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-offset-2'
        )}
      >
        <span
          aria-hidden="true"
          className={classNames(
            isChecked ? 'translate-x-5' : 'translate-x-0',
            'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out'
          )}
        />
      </Switch>
      <Switch.Label
        as="span"
        className="ml-3 text-sm flex justify-center gap-2 items-center"
      >
        <span
          className={`font-medium ${
            !isChecked ? 'text-slate-500' : 'text-white'
          }`}
        >
          {rightLabel}
        </span>{' '}
        {/* <MicrophoneIcon width={25} height={25} className={`${!isAudio && 'opacity-50'}`} /> */}
      </Switch.Label>
    </Switch.Group>
  );
}
