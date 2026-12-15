type UserListPanelProps = {
  uids: string[];
  activeUid: string | null;
  setActiveUid: (uid: string) => void;
};

export default function UserListPanel({
  uids,
  activeUid,
  setActiveUid,
}: UserListPanelProps) {
  return (
    <div className="w-[22vw] h-full bg-secondary/10 border-r border-subtle px-8 pb-8 pt-36 overflow-y-auto xl:pt-44">
      <h2 className="mb-8 h5">채팅 목록</h2>

      <div className="flex flex-col gap-3">
        {uids.map((uid) => (
          <button
            key={uid}
            onClick={() => setActiveUid(uid)}
            className={`body3 p-3 rounded-xl text-left ${
              activeUid === uid
                ? "bg-secondary text-primary"
                : "bg-secondary/5 text-foreground"
            }`}
          >
            {uid}
          </button>
        ))}
      </div>
    </div>
  );
}
