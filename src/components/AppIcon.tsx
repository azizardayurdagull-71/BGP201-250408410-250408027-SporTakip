import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';

export type IconName =
  | 'home'
  | 'programs'
  | 'exercises'
  | 'profile'
  | 'bmi'
  | 'plus'
  | 'sun'
  | 'moon';

interface AppIconProps {
  name: IconName;
  color: string;
  size?: number;
}

function createIconStyles(size: number, color: string) {
  const stroke = Math.max(2, Math.round(size * 0.095));
  return StyleSheet.create({
    box: {
      width: size,
      height: size,
      justifyContent: 'center',
      alignItems: 'center',
    },
    rowCenter: {
      width: size,
      height: size,
      flexDirection: 'row',
      alignItems: 'center',
    },
    colCenter: {
      width: size,
      height: size,
      justifyContent: 'center',
      alignItems: 'center',
    },
    homeRoof: {
      position: 'absolute',
      width: size * 0.5,
      height: size * 0.5,
      borderTopWidth: stroke,
      borderLeftWidth: stroke,
      borderColor: color,
      top: size * 0.14,
      transform: [{ rotate: '45deg' }],
    },
    homeBody: {
      position: 'absolute',
      width: size * 0.58,
      height: size * 0.38,
      borderWidth: stroke,
      borderTopWidth: 0,
      borderColor: color,
      borderBottomLeftRadius: 3,
      borderBottomRightRadius: 3,
      bottom: size * 0.12,
    },
    listWrap: {
      width: size,
      height: size,
      justifyContent: 'space-evenly',
      paddingVertical: 2,
    },
    listRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    listDot: {
      width: stroke + 1,
      height: stroke + 1,
      borderRadius: stroke,
      backgroundColor: color,
    },
    listLineLong: {
      width: size * 0.66,
      height: stroke,
      borderRadius: stroke,
      backgroundColor: color,
    },
    listLineShort: {
      width: size * 0.46,
      height: stroke,
      borderRadius: stroke,
      backgroundColor: color,
    },
    plateOuter: {
      width: stroke + 1,
      height: size * 0.42,
      borderRadius: 2,
      backgroundColor: color,
    },
    plateInnerLeft: {
      width: stroke + 1,
      height: size * 0.64,
      borderRadius: 2,
      backgroundColor: color,
      marginLeft: 1.5,
    },
    plateInnerRight: {
      width: stroke + 1,
      height: size * 0.64,
      borderRadius: 2,
      backgroundColor: color,
      marginRight: 1.5,
    },
    bar: {
      flex: 1,
      height: stroke,
      backgroundColor: color,
    },
    avatarHead: {
      width: size * 0.38,
      height: size * 0.38,
      borderRadius: size * 0.2,
      borderWidth: stroke,
      borderColor: color,
      marginBottom: size * 0.08,
    },
    avatarBody: {
      width: size * 0.68,
      height: size * 0.32,
      borderTopLeftRadius: size * 0.34,
      borderTopRightRadius: size * 0.34,
      borderWidth: stroke,
      borderBottomWidth: 0,
      borderColor: color,
    },
    bmiFrame: {
      width: size * 0.82,
      height: size * 0.82,
      borderRadius: size * 0.22,
      borderWidth: stroke,
      borderColor: color,
      alignItems: 'center',
      paddingTop: size * 0.14,
    },
    bmiArc: {
      width: size * 0.42,
      height: size * 0.22,
      borderTopLeftRadius: size * 0.21,
      borderTopRightRadius: size * 0.21,
      borderWidth: stroke,
      borderBottomWidth: 0,
      borderColor: color,
    },
    bmiNeedle: {
      width: stroke,
      height: size * 0.16,
      backgroundColor: color,
      marginTop: -size * 0.12,
      transform: [{ rotate: '28deg' }],
    },
    plusHorizontal: {
      position: 'absolute',
      width: size * 0.64,
      height: stroke,
      borderRadius: stroke,
      backgroundColor: color,
    },
    plusVertical: {
      position: 'absolute',
      width: stroke,
      height: size * 0.64,
      borderRadius: stroke,
      backgroundColor: color,
    },
    sunCore: {
      width: size * 0.44,
      height: size * 0.44,
      borderRadius: size * 0.22,
      borderWidth: stroke,
      borderColor: color,
    },
    sunRayHorizontal: {
      position: 'absolute',
      width: size * 0.86,
      height: stroke,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    sunRayVertical: {
      position: 'absolute',
      width: size * 0.86,
      height: stroke,
      flexDirection: 'row',
      justifyContent: 'space-between',
      transform: [{ rotate: '90deg' }],
    },
    sunRayDiagA: {
      position: 'absolute',
      width: size * 0.86,
      height: stroke,
      flexDirection: 'row',
      justifyContent: 'space-between',
      transform: [{ rotate: '45deg' }],
    },
    sunRayDiagB: {
      position: 'absolute',
      width: size * 0.86,
      height: stroke,
      flexDirection: 'row',
      justifyContent: 'space-between',
      transform: [{ rotate: '135deg' }],
    },
    sunTip: {
      width: stroke + 1,
      height: stroke,
      borderRadius: stroke,
      backgroundColor: color,
    },
    moonShape: {
      width: size * 0.68,
      height: size * 0.68,
      borderRadius: size * 0.34,
      borderWidth: stroke,
      borderColor: color,
      borderTopColor: 'transparent',
      borderRightColor: 'transparent',
      transform: [{ rotate: '45deg' }],
    },
  });
}

export default function AppIcon({ name, color, size = 22 }: AppIconProps) {
  const s = useMemo(() => createIconStyles(size, color), [size, color]);

  if (name === 'home') {
    return (
      <View style={s.box}>
        <View style={s.homeRoof} />
        <View style={s.homeBody} />
      </View>
    );
  }
  if (name === 'programs') {
    return (
      <View style={s.listWrap}>
        <View style={s.listRow}>
          <View style={s.listDot} />
          <View style={s.listLineLong} />
        </View>
        <View style={s.listRow}>
          <View style={s.listDot} />
          <View style={s.listLineLong} />
        </View>
        <View style={s.listRow}>
          <View style={s.listDot} />
          <View style={s.listLineShort} />
        </View>
      </View>
    );
  }
  if (name === 'exercises') {
    return (
      <View style={s.rowCenter}>
        <View style={s.plateOuter} />
        <View style={s.plateInnerLeft} />
        <View style={s.bar} />
        <View style={s.plateInnerRight} />
        <View style={s.plateOuter} />
      </View>
    );
  }
  if (name === 'profile') {
    return (
      <View style={s.colCenter}>
        <View style={s.avatarHead} />
        <View style={s.avatarBody} />
      </View>
    );
  }
  if (name === 'bmi') {
    return (
      <View style={s.box}>
        <View style={s.bmiFrame}>
          <View style={s.bmiArc} />
          <View style={s.bmiNeedle} />
        </View>
      </View>
    );
  }
  if (name === 'plus') {
    return (
      <View style={s.box}>
        <View style={s.plusHorizontal} />
        <View style={s.plusVertical} />
      </View>
    );
  }
  if (name === 'sun') {
    return (
      <View style={s.box}>
        <View style={s.sunCore} />
        <View style={s.sunRayHorizontal}>
          <View style={s.sunTip} />
          <View style={s.sunTip} />
        </View>
        <View style={s.sunRayVertical}>
          <View style={s.sunTip} />
          <View style={s.sunTip} />
        </View>
        <View style={s.sunRayDiagA}>
          <View style={s.sunTip} />
          <View style={s.sunTip} />
        </View>
        <View style={s.sunRayDiagB}>
          <View style={s.sunTip} />
          <View style={s.sunTip} />
        </View>
      </View>
    );
  }

  return (
    <View style={s.box}>
      <View style={s.moonShape} />
    </View>
  );
}
