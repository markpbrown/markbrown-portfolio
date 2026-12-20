interface FileTabProps {
  name: string
}

export const FileTab = ({ name }: FileTabProps) => (
  <div className="flex shrink-0 bg-screen-bar px-3 pt-2.5 font-display leading-none">
    <span className="bg-screen px-[.74em] py-[.43em] text-[1.23em] text-white compact:text-[1.5em]">
      {name}
    </span>
  </div>
)
