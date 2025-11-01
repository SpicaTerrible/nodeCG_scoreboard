import { useCallback, useEffect, useRef, useState } from 'react';
import { replicantDefaultValues, type ReplicantMap } from './replicant';

/**
 * Replicantを使用するためのカスタムフック
 * useStateのようなインターフェースでReplicantを扱える
 */
export const useReplicant = <T extends keyof ReplicantMap>(
  name: T
): [ReplicantMap[T] | undefined, (newValue: ReplicantMap[T]) => void] => {
  const [rep] = useState(() => {
    console.log(`[useReplicant] Initializing ${name}`);
    const replicant = nodecg.Replicant(name, {
      defaultValue: replicantDefaultValues[name]
    });
    return replicant;
  });
  
  const [value, setValue] = useState<ReplicantMap[T] | undefined>(() => {
    // 初期値を設定
    if (rep.value === undefined) {
      console.log(`[useReplicant ${name}] Setting initial value`);
      rep.value = replicantDefaultValues[name];
    }
    return rep.value;
  });

  useEffect(() => {
    const handleChange = (newValue: ReplicantMap[T]) => {
      console.log(`[Replicant ${name}] Changed:`, newValue);
      setValue(newValue);
    };
    
    console.log(`[useReplicant ${name}] Setting up listener`);
    rep.on('change', handleChange);
    
    // 現在の値を即座に反映
    if (rep.value !== undefined) {
      console.log(`[useReplicant ${name}] Current value:`, rep.value);
      setValue(rep.value);
    }
    
    return () => {
      console.log(`[useReplicant ${name}] Removing listener`);
      rep.removeListener('change', handleChange);
    };
  }, [rep, name]);

  const updateValue = useCallback((newValue: ReplicantMap[T]) => {
    console.log(`[Replicant ${name}] Updating to:`, newValue);
    try {
      // 値を設定（これでchangeイベントが発火する）
      rep.value = newValue;
      console.log(`[Replicant ${name}] Update successful`);
    } catch (error) {
      console.error(`[Replicant ${name}] Update failed:`, error);
    }
  }, [rep, name]);

  return [value, updateValue];
};

/**
 * 前回の値を保持するフック
 * アニメーションで前回の状態から現在の状態への遷移に使用
 */
export const usePrevious = <T>(value: T): T | undefined => {
  const ref = useRef<T>();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
};