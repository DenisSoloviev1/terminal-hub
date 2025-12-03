export enum TerminalStatusEnum {
  /** Создан */
  CREATED = 'CREATED',
  /** Отклонен */
  DECLINED = 'DECLINED',
  /** Подтвержден */
  APPROVED = 'APPROVED',
  /** Ожидает верификации в центральном офисе */
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  /** Ожидает удаления в центральном офисе */
  PENDING_DELETED = 'PENDING_DELETED',
  /** Удален из ппс, но не из базы центрального офиса */
  // DELETED = "DELETED",
}
