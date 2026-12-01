// 公開デモは閲覧専用。ALLOW_WRITES="true" を明示した環境だけ書き込みを許可する。
export const writesAllowed = process.env.ALLOW_WRITES === "true"

export const READ_ONLY_MESSAGE = "閲覧専用のデモのため、データは変更できません"
