# Per afbeelding: titel, lijst (bronkleur in het ChatGPT-plaatje -> kleur uit docs/kleurenkaart.md),
# 'dun' = lijnkleuren (minder opschonen), 'fix'/'na' = aanpassingen per gebied (voor/na het opschonen).
import numpy as np
from scipy import ndimage as nd
BG = '#0a1b2f'

def lb_oog(lab, X, Y, I):
    lb = lab == I('#d8eefb'); lens = (X > 420) & (X < 610) & (Y > 350) & (Y < 680)
    lab[lb & lens] = I('#c4edff'); lab[lb & ~lens & (X > 440)] = I(BG)   # geen lichtblauwe buitenrand
    lab[(lab == I('#ffe27a')) & (X > 1150)] = I('#f9c934')  # oogzenuw
    return lab

def oog_na(lab, X, Y, I):
    oog = nd.binary_fill_holes(lab != I(BG))
    zbox = (X > 455) & (X < 600) & (((Y > 290) & (Y < 375)) | ((Y > 645) & (Y < 730))) & oog
    lab[zbox & np.isin(lab, [I(BG), I('#0b2a5c'), I('#fbf0ef')])] = I('#833b44')   # lensbandjes: holte zonder gaatjes
    for x in (487, 506, 525):                                                  # lensbandjes als nette witte draadjes
        lab[zbox & (abs(X - x) < 3.5) & (lab == I('#833b44'))] = I('#fbf0ef')
    rand = (X > 600) | (Y < 260) | (Y > 790)
    lab[rand & (lab == I('#833b44'))] = I('#ffe27a')                          # gestippelde donkere lijn weg
    oranje = nd.binary_dilation(lab == I('#fd9b48'), iterations=8)
    lab[(lab == I('#e5483f')) & ~oranje & (X < 1150) & ((Y < 560) | (Y > 650))] = I('#f4a09a')          # losse rode randlijntjes weg (vaten blijven)
    O, R = I('#fd9b48'), I('#e5483f')
    G = nd.binary_fill_holes(np.isin(lab, [O, R])) & (X < 1080)             # glasachtig lichaam met vaatjes
    vreemd = G & ~np.isin(lab, [O, R]); bijR = nd.binary_dilation(lab == R, iterations=6)
    lab[vreemd & bijR] = R; lab[vreemd & ~bijR] = O
    lens = nd.binary_dilation(lab == I('#c4edff'), iterations=10)
    lab[lens & (X > 470) & (lab == I('#2e6bb8'))] = I('#0b2a5c')             # lensrand overal even donker
    return lab

def skelet_na(lab, X, Y, I):
    lab[(lab == I('#8f7f6c')) & (Y > 200)] = I(BG); return lab

def lichaam(lab, X, Y, I):
    om = lab == I('#6fb3e0'); vol = nd.binary_fill_holes(om | ((lab != I(BG)) & ~om))
    lab[vol & (lab == I(BG))] = I('#0b2440')
    L, n = nd.label(lab == I('#0b2440')); sz = nd.sum(np.ones_like(L), L, range(1, n+1))
    klein = np.zeros(n+1, bool); klein[1:] = sz < 400; lab[klein[L]] = I('#fbb296')   # losse stipjes in de darm weg
    return lab

def modellen(lab, X, Y, I):
    m = (Y < 520) & (((X > 320) & (X < 570)) | ((X > 925) & (X < 1170)) | ((X > 1495) & (X < 1730)))
    lab[m & (lab == I('#a4d1fd'))] = I('#a8c8f5'); lab[m & (lab == I('#7fb6f5'))] = I('#6fa0e8')
    return lab

def klieren_fix(lab, X, Y, I):
    om = lab == I('#6fb3e0')
    lab[nd.binary_fill_holes(nd.binary_closing(om, iterations=14)) & (lab == I(BG))] = I('#0b2440')            # lichaam vullen
    hs = Y < 330; kl = (X - 632)**2 + (Y - 250)**2 < 60**2                     # hersenen bovenin, kleine hersenen rond
    lab[hs & (lab == I('#fdbb57'))] = I('#f9c934')
    lab[hs & kl & (lab == I('#f08a93'))] = I('#ae8ac8'); lab[hs & kl & (lab == I('#b84a5c'))] = I('#7a5aa6')
    lab[hs & ~kl & (lab == I('#b84a5c'))] = I('#8c2c3a')
    lab[~hs & (lab == I('#f08a93')) & (Y < 520)] = I('#fdbb57')               # schildklier
    lab[~hs & (lab == I('#f08a93'))] = I('#f58ca0')                            # baarmoeder, zaadleiders
    return lab

CFG = {
 'gewricht': dict(titel='Bouw van een gewricht', kleuren=[
    ('#091a2f', BG), ('#fee3c3', '#fee4c1'), ('#feeedd', '#fee4c1'), ('#fdd49b', '#fbd39a'),
    ('#eeb98c', '#eab184'), ('#a4cffd', '#a4d1fd'), ('#88bcf8', '#7fb6f5'), ('#963a4d', '#833b44'),
    ('#fdc85a', '#fdc85a'), ('#e45e5e', '#e45e5e'), ('#fca098', '#f29a95')], min=150, mink={'#fbd39a': 8000}),
 'hersenen': dict(titel='Hersenen', kleuren=[
    ('#091a2f', BG), ('#fb9d9d', '#f08a93'), ('#d4646a', '#8c2c3a'), ('#b08dcb', '#ae8ac8'),
    ('#8561a6', '#7a5aa6'), ('#fcd44f', '#f9c934'), ('#eaa94a', '#f9c934')], dun={'#8c2c3a', '#7a5aa6'}, onder={'#8c2c3a': '#f08a93', '#7a5aa6': '#ae8ac8'}),
 'zenuwcel': dict(titel='Zenuwcel', kleuren=[
    ('#011832', BG), ('#cbacf6', '#c9b0f0'), ('#944fb6', '#8e4fb5'), ('#fee39a', '#f9c934'),
    ('#fdd976', '#f9c934'), ('#e2ae4a', '#d9a21e'), ('#b1defa', '#6fb3e0'), ('#5fa8e8', '#6fb3e0')],
    dun={'#6fb3e0', '#d9a21e'}, heel={'#d9a21e'}, min=150, mink={'#d9a21e': 30}, onder={'#d9a21e': '#f9c934'}),
 'hart': dict(titel='Het hart', kleuren=[
    ('#091a2f', BG), ('#739ee6', '#6f9ee6'), ('#497bc5', '#4f7ccc'), ('#fc6e67', '#f26d6a'),
    ('#f47174', '#f27578'), ('#fd9e9e', '#f9a3a3'), ('#d24e4f', '#d65153'), ('#fdd885', '#b5303a')],
    min=1500, glad=8, gladk={'#d65153': 24, '#f9a3a3': 12, '#f26d6a': 14}, mink={'#d65153': 6000, '#f26d6a': 15000}, onder={'#b5303a': '#f27578', '#d65153': '#f27578'}),
 'oog': dict(titel='Bouw van het oog', kleuren=[
    ('#021634', BG), ('#c4eafd', '#d8eefb'), ('#b4e4fd', '#d8eefb'), ('#fbf0ef', '#fbf0ef'),
    ('#fd9c96', '#f4a09a'), ('#e9958f', '#f4a09a'), ('#e5483f', '#e5483f'), ('#ffda60', '#ffe27a'),
    ('#fe9c4b', '#fd9b48'), ('#2c70b9', '#2e6bb8'), ('#0b2a5c', '#0b2a5c'), ('#a23429', '#833b44')],
    dun={'#e5483f'}, fix=lb_oog, na=oog_na, min=400, glad=6, gladk={'#d8eefb': 12, '#fbf0ef': 10, '#f4a09a': 8}, mink={'#e5483f': 600}, onder={'#e5483f': '#fd9b48'}, extra=['#c4edff', '#f9c934']),
 'spijsvertering': dict(titel='Spijsverteringsstelsel', kleuren=[
    ('#01162d', BG), ('#00ff00', '#0b2440'), ('#9ce3f9', '#6fb3e0'), ('#e86e78', '#e8727c'),
    ('#e3676f', '#e8727c'), ('#fcba56', '#fdbb57'), ('#b5444a', '#b6434a'), ('#66af4b', '#6ab04c'),
    ('#faaf92', '#fbb296'), ('#e29e7c', '#fbb296')], dun={'#6fb3e0'}, na=lichaam, min=150, mink={'#0b2440': 800},
    lijnen=('#e0836a', 4, 'M455 734C480 729 503 741 527 737S553 733 561 737M447 753C440 745 443 738 452 735'
     'M463 768C490 763 511 773 534 768S551 765 557 766M560 752C567 759 566 766 558 768'
     'M479 790C504 785 525 795 548 790S559 787 565 789M452 773C444 780 447 788 457 791')),
 'skelet': dict(titel='Het skelet', kleuren=[
    ('#08192e', BG), ('#fdebcf', '#fee4c1'), ('#d2bda2', '#fbd39a'), ('#927b63', '#8f7f6c'),
    ('#716d65', BG), ('#afd2ed', '#a4d1fd'), ('#bbcad0', '#a4d1fd')], dun={'#fbd39a'}, na=skelet_na, min=60, glad=2),
 'gewrichtstypen': dict(titel='Soorten gewrichten', kleuren=[
    ('#011631', BG), ('#fdecd8', '#fee4c1'), ('#ffe5c8', '#fee4c1'), ('#f9d4af', '#fbd39a'),
    ('#a7cfff', '#a4d1fd'), ('#6cabf3', '#7fb6f5'), ('#3b78c8', '#7fb6f5'), ('#fc6657', '#ff7a59'),
    ('#f88a5a', '#ff7a59'), ('#c6dffb', '#6fb3e0')], dun={'#6fb3e0'}, fix=modellen, min=150, extra=['#a8c8f5', '#6fa0e8']),
 'actine-myosine': dict(titel='Actine en myosine', kleuren=[
    ('#01182e', BG), ('#f4434f', '#f2545b'), ('#38a4f6', '#3aa0f0')], min=100, glad=2),
 'hormoonklieren': dict(titel='Hormoonklieren', kleuren=[
    ('#011734', BG), ('#a0e7f5', '#6fb3e0'), ('#b6f0fb', '#6fb3e0'), ('#95cdde', '#6fb3e0'), ('#fb808a', '#f08a93'),
    ('#fbcb4e', '#fdbb57'), ('#fcb331', '#fdbb57'), ('#fed1da', '#fdbb57'), ('#d35f6a', '#b84a5c'), ('#ca545d', '#b84a5c')],
    dun={'#6fb3e0', '#8c2c3a', '#7a5aa6'}, fix=klieren_fix, min=150, extra=['#0b2440', '#f9c934', '#ae8ac8', '#7a5aa6', '#8c2c3a', '#f58ca0'],
    onder={'#8c2c3a': '#f08a93', '#7a5aa6': '#ae8ac8'}),
 'spier-fibril': dict(titel='Van spier tot spierfibril', kleuren=[
    ('#0b1723', BG), ('#132331', '#0b2440'), ('#152432', '#0b2440'), ('#728da8', '#6fb3e0'), ('#64e6e4', '#6fb3e0'),
    ('#e37679', '#c94b55'), ('#ea8084', '#c94b55'), ('#cc5e62', '#a63a46'), ('#f09397', '#e58a90'), ('#f3a4a8', '#e58a90'),
    ('#fcb1b3', '#f7c1c1'), ('#f8d7cc', '#f4ede4'), ('#a785aa', '#8e4fb5')], dun={'#6fb3e0', '#a63a46'}, min=150, glad=4,
    onder={'#a63a46': '#c94b55'}),
 'hersenen-voor': dict(titel='Hersenen (vooraanzicht)', kleuren=[
    ('#0c1b2f', BG), ('#fca09c', '#f08a93'), ('#d56267', '#8c2c3a'), ('#b75359', '#8c2c3a'), ('#aa84bb', '#ae8ac8'),
    ('#836298', '#7a5aa6'), ('#fed249', '#f9c934'), ('#db9742', '#f9c934')], dun={'#8c2c3a', '#7a5aa6'},
    onder={'#8c2c3a': '#f08a93', '#7a5aa6': '#ae8ac8'}, min=200),
 'arm': dict(titel='Buigspier en strekspier', kleuren=[
    ('#02142e', BG), ('#fde4c5', '#fee4c1'), ('#f9e7ce', '#fee4c1'), ('#faf0df', '#fee4c1'), ('#debc98', '#fbd39a'),
    ('#ea5057', '#c94b55'), ('#f8a6a0', '#e58a90'), ('#e9948e', '#e58a90'), ('#eedbdf', '#f4ede4'), ('#e5ccc1', '#f4ede4'),
    ('#f9833e', '#ff7a59'), ('#aad2f9', '#a4d1fd'), ('#d3e3f2', '#a4d1fd'), ('#5ba6ee', '#7fb6f5')], dun={'#fbd39a'}, min=150),
}
