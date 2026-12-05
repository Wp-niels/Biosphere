# Per afbeelding: titel, lijst (bronkleur in het ChatGPT-plaatje -> kleur uit docs/kleurenkaart.md),
# 'dun' = lijnkleuren (minder opschonen), 'fix'/'na' = aanpassingen per gebied (voor/na het opschonen).
import numpy as np
from scipy import ndimage as nd
BG = '#0a1b2f'

def lb_oog(lab, X, Y, I):
    lb = lab == I('#d8eefb'); lens = (X > 420) & (X < 610) & (Y > 350) & (Y < 680)
    lab[lb & lens] = I('#c4edff'); lab[lb & ~lens & (X > 440)] = I(BG)   # geen lichtblauwe buitenrand
    lab[(lab == I('#ffe27a')) & (X > 1150) & (Y > 540) & (Y < 640)] = I('#f9c934')  # oogzenuw
    return lab

def oog_na(lab, X, Y, I):
    zon = (X > 430) & (X < 620) & ((Y < 380) | (Y > 640)) & (lab == I('#0b2a5c'))
    lab[zon] = I('#833b44'); return lab

def skelet_na(lab, X, Y, I):
    lab[(lab == I('#8f7f6c')) & (Y > 200)] = I(BG); return lab

def lichaam(lab, X, Y, I):
    om = lab == I('#6fb3e0'); vol = nd.binary_fill_holes(om | ((lab != I(BG)) & ~om))
    lab[vol & (lab == I(BG))] = I('#0b2440'); return lab

def modellen(lab, X, Y, I):
    m = (Y < 520) & (((X > 320) & (X < 570)) | ((X > 925) & (X < 1170)) | ((X > 1495) & (X < 1730)))
    lab[m & (lab == I('#a4d1fd'))] = I('#a8c8f5'); lab[m & (lab == I('#7fb6f5'))] = I('#6fa0e8')
    return lab

CFG = {
 'gewricht': dict(titel='Bouw van een gewricht', kleuren=[
    ('#091a2f', BG), ('#fee3c3', '#fee4c1'), ('#feeedd', '#fee4c1'), ('#fdd49b', '#fbd39a'),
    ('#eeb98c', '#eab184'), ('#a4cffd', '#a4d1fd'), ('#88bcf8', '#7fb6f5'), ('#963a4d', '#833b44'),
    ('#fdc85a', '#fdc85a'), ('#e45e5e', '#e45e5e'), ('#fca098', '#f29a95')], min=150),
 'hersenen': dict(titel='Hersenen', kleuren=[
    ('#091a2f', BG), ('#fb9d9d', '#f08a93'), ('#d4646a', '#8c2c3a'), ('#b08dcb', '#ae8ac8'),
    ('#8561a6', '#7a5aa6'), ('#fcd44f', '#f9c934'), ('#eaa94a', '#f9c934')], dun={'#8c2c3a', '#7a5aa6'}),
 'zenuwcel': dict(titel='Zenuwcel', kleuren=[
    ('#011832', BG), ('#cbacf6', '#c9b0f0'), ('#944fb6', '#8e4fb5'), ('#fee39a', '#f9c934'),
    ('#fdd976', '#f9c934'), ('#e2ae4a', '#d9a21e'), ('#b1defa', '#6fb3e0'), ('#5fa8e8', '#6fb3e0')],
    dun={'#6fb3e0', '#d9a21e'}, min=150),
 'hart': dict(titel='Het hart', kleuren=[
    ('#091a2f', BG), ('#739ee6', '#6f9ee6'), ('#497bc5', '#4f7ccc'), ('#fc6e67', '#f26d6a'),
    ('#f47174', '#f27578'), ('#fd9e9e', '#f9a3a3'), ('#d24e4f', '#d65153'), ('#fdd885', '#b5303a')]),
 'oog': dict(titel='Bouw van het oog', kleuren=[
    ('#021634', BG), ('#c4eafd', '#d8eefb'), ('#b4e4fd', '#d8eefb'), ('#fbf0ef', '#fbf0ef'),
    ('#fd9c96', '#f4a09a'), ('#e9958f', '#f4a09a'), ('#e5483f', '#e5483f'), ('#ffda60', '#ffe27a'),
    ('#fe9c4b', '#fd9b48'), ('#2c70b9', '#2e6bb8'), ('#0b2a5c', '#0b2a5c'), ('#a23429', '#833b44')],
    dun={'#e5483f'}, fix=lb_oog, na=oog_na, min=150, extra=['#c4edff', '#f9c934']),
 'spijsvertering': dict(titel='Spijsverteringsstelsel', kleuren=[
    ('#01162d', BG), ('#00ff00', '#0b2440'), ('#9ce3f9', '#6fb3e0'), ('#e86e78', '#e8727c'),
    ('#e3676f', '#e8727c'), ('#fcba56', '#fdbb57'), ('#b5444a', '#b6434a'), ('#66af4b', '#6ab04c'),
    ('#faaf92', '#fbb296'), ('#e29e7c', '#fbb296')], dun={'#6fb3e0'}, na=lichaam, min=150),
 'skelet': dict(titel='Het skelet', kleuren=[
    ('#08192e', BG), ('#fdebcf', '#fee4c1'), ('#d2bda2', '#fbd39a'), ('#927b63', '#8f7f6c'),
    ('#716d65', BG), ('#afd2ed', '#a4d1fd'), ('#bbcad0', '#a4d1fd')], dun={'#fbd39a'}, na=skelet_na, min=60, glad=2),
 'gewrichtstypen': dict(titel='Soorten gewrichten', kleuren=[
    ('#011631', BG), ('#fdecd8', '#fee4c1'), ('#ffe5c8', '#fee4c1'), ('#f9d4af', '#fbd39a'),
    ('#a7cfff', '#a4d1fd'), ('#6cabf3', '#7fb6f5'), ('#3b78c8', '#7fb6f5'), ('#fc6657', '#ff7a59'),
    ('#f88a5a', '#ff7a59'), ('#c6dffb', '#6fb3e0')], dun={'#6fb3e0'}, fix=modellen, min=150, extra=['#a8c8f5', '#6fa0e8']),
 'actine-myosine': dict(titel='Actine en myosine', kleuren=[
    ('#01182e', BG), ('#f4434f', '#f2545b'), ('#38a4f6', '#3aa0f0')], min=100, glad=2),
}
