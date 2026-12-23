/**
 * @module store/hooks.ts
 * Typed Redux useAppDispatch and useAppSelector hooks.
 */
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './index';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
