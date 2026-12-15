import { formatTime } from "@/utils/messageUtils";

type MessageBubbleProps = {
  text: string;
  image_url: string | null;
  sender: "admin" | "user";
  timestamp: string;
  showTime: boolean;
  isAdminPage: boolean;
  showProfile: boolean;
};

export default function MessageBubble({
  text,
  image_url,
  sender,
  timestamp,
  showTime,
  isAdminPage,
  showProfile,
}: MessageBubbleProps) {
  const isAdmin = sender === "admin";
  const isOnlyImageWithTimeStamp = !text && image_url && showTime;

  const baseClass = {
    admin: {
      base: "items-start",
      onlyImageWithTimeStamp: "!flex-row !items-end",
    },
    user: {
      base: "items-end",
      onlyImageWithTimeStamp: "!flex-row-reverse",
    },
  };
  const bubbleStyle =
    "body2 break-words py-3 px-5 rounded-3xl max-w-[200px] block md:max-w-[400px] lg:max-w-[600px] xl:px-6 xl:max-w-[840px] xl:rounded-bubble";
  const imageStyle =
    "min-w-[100px] min-h-[100px] max-w-[200px] max-h-[200px] rounded-lg object-contain md:max-w-[400px] lg:max-w-[600px]";
  const timestampStyle = "text-muted caption2";

  const isSendMessage = isAdminPage ? !isAdmin : isAdmin;

  {
    return (
      <div
        className={`${isSendMessage ? "flex flex-col" : "flex justify-end"}`}
      >
        {isSendMessage && showProfile && (
          <div className="flex items-center gap-2 my-4">
            <div className="w-3 h-3 rounded-full bg-surface xl:w-[14px] xl:h-[14px]" />
            <span className="text-surface body3 font-semibold">
              {isAdmin ? "YOUNG" : "USER"}
            </span>
          </div>
        )}
        <div
          className={`flex flex-col gap-4 ${
            isSendMessage ? baseClass.admin.base : baseClass.user.base
          } ${
            isOnlyImageWithTimeStamp
              ? isSendMessage
                ? baseClass.admin.onlyImageWithTimeStamp
                : baseClass.user.onlyImageWithTimeStamp
              : ""
          }`}
        >
          {image_url && (
            <img
              src={image_url}
              alt={isAdmin ? "관리자 첨부 이미지" : "사용자 첨부 이미지"}
              className={`${imageStyle}`}
              onClick={(e) => {
                const target = e.target as HTMLImageElement;
                window.open(target.src, "_blank");
              }}
            />
          )}
          {!text && showTime && (
            <span className={`${timestampStyle}`}>
              {formatTime(new Date(timestamp))}
            </span>
          )}
          {text && (
            <div className="w-fit flex items-end">
              {!isSendMessage && showTime && (
                <span className={`${timestampStyle} mr-3`}>
                  {formatTime(new Date(timestamp))}
                </span>
              )}
              <span
                className={`${bubbleStyle} ${
                  isSendMessage
                    ? "bg-chat text-foreground"
                    : "bg-surface text-primary"
                }`}
              >
                {text}
              </span>
              {isSendMessage && showTime && (
                <span className={`${timestampStyle} ml-3`}>
                  {formatTime(new Date(timestamp))}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }
}
