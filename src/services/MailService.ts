class MailService {
  sendActivationLink(email: string, link: string) {
    console.log(`[MAIL] Активация для ${email}: ${link}`);
  }

  sendPasswordRecoveryLink(email: string, link: string) {
    console.log(`[MAIL] Восстановление пароля для ${email}: ${link}`);
  }
}

export default new MailService();