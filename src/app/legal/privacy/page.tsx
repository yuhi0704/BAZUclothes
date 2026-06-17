export default function PrivacyPage() {
  return (
    <div className="container-x py-14">
      <p className="label">Legal</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tightest">
        プライバシーポリシー
      </h1>

      <div className="mt-8 max-w-2xl space-y-6 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="text-base font-medium text-ink">取得する情報</h2>
          <p className="mt-2">
            会員登録時のメールアドレス、配送に必要な氏名・住所・電話番号、取引履歴を取得します。
            クレジットカード情報は取得せず、決済代行のStripeが管理します。
          </p>
        </section>
        <section>
          <h2 className="text-base font-medium text-ink">利用目的</h2>
          <p className="mt-2">
            商品の配送、取引の成立・連絡、本人確認、不正利用の防止のために利用します。
          </p>
        </section>
        <section>
          <h2 className="text-base font-medium text-ink">第三者提供</h2>
          <p className="mt-2">
            取引成立時、配送に必要な範囲で出品者・購入者間に情報を開示します。
            決済処理のためStripeに必要な情報を提供します。
          </p>
        </section>
        <section>
          <h2 className="text-base font-medium text-ink">お問い合わせ</h2>
          <p className="mt-2">
            個人情報の開示・訂正・削除のご請求は、特定商取引法に基づく表記の連絡先までご連絡ください。
          </p>
        </section>
        <p className="text-xs">※ 公開前に内容を実態に合わせて調整してください。</p>
      </div>
    </div>
  );
}
