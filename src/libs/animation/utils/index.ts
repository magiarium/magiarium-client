export * from './animator'; // factoryに対して汎用的に利用できる、アニメーション実装用の関数まとめ
export * from './controller'; // 実際の作成はfactoryが行うため、型定義のみ利用可能
export * from './factory'; // マネージャーに登録するアニメーションコントローラーはfactory経由で作成する
