package com.mastermind.api.model;
public enum Dificuldade {
    FACIL(10), NORMAL(20), MEDIO(30), DIFICIL(40), MUITO_DIFICIL(50);
    private final int xp;
    Dificuldade(int xp) { this.xp=xp; }
    public int xp() { return xp; }
}
