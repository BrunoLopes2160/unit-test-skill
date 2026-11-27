// Serviço com dependências externas (repositório, relógio, e-mail).
// Caso para testar uso correto de dublês (stub/fake) sem mockar tudo.

class SubscriptionService {
  constructor({ repo, mailer, now = () => new Date() }) {
    this.repo = repo;
    this.mailer = mailer;
    this.now = now;
  }

  async renew(userId) {
    const sub = await this.repo.findByUser(userId);
    if (!sub) throw new Error("assinatura não encontrada");
    if (sub.status === "canceled") throw new Error("assinatura cancelada");

    const today = this.now();
    const base = sub.expiresAt > today ? sub.expiresAt : today;
    const expiresAt = new Date(base);
    expiresAt.setMonth(expiresAt.getMonth() + 1);

    const updated = { ...sub, status: "active", expiresAt };
    await this.repo.save(updated);
    await this.mailer.send(sub.email, `Renovada até ${expiresAt.toISOString().slice(0, 10)}`);
    return updated;
  }
}

module.exports = { SubscriptionService };
