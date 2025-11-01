import styled from 'styled-components';

/**
 * ボタンのバリエーション
 */
export const Button = styled.button<{ 
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
}>`
  background: ${({ variant = 'primary' }) => {
    switch (variant) {
      case 'primary': return '#1976d2';
      case 'secondary': return '#757575';
      case 'danger': return '#d32f2f';
      default: return '#1976d2';
    }
  }};
  color: white;
  padding: ${({ size = 'medium' }) => {
    switch (size) {
      case 'small': return '0.5rem 1rem';
      case 'medium': return '0.75rem 1.5rem';
      case 'large': return '1rem 2rem';
      default: return '0.75rem 1.5rem';
    }
  }};
  font-size: ${({ size = 'medium' }) => {
    switch (size) {
      case 'small': return '0.875rem';
      case 'medium': return '1rem';
      case 'large': return '1.25rem';
      default: return '1rem';
    }
  }};
  font-weight: 600;
  border-radius: 4px;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }
`;

/**
 * カードコンテナ
 */
export const Card = styled.div`
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
`;

/**
 * セクションタイトル
 */
export const SectionTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #333;
  border-bottom: 2px solid #1976d2;
  padding-bottom: 0.5rem;
`;

/**
 * フォームグループ
 */
export const FormGroup = styled.div`
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
`;

/**
 * フォーム行(横並び)
 */
export const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
`;

/**
 * インプット
 */
export const Input = styled.input`
  width: 100%;
`;

/**
 * セレクト
 */
export const Select = styled.select`
  width: 100%;
  padding: 0.5rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: white;
  cursor: pointer;

  &:focus {
    border-color: #1976d2;
    box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.1);
  }
`;

/**
 * スコア表示
 */
export const ScoreDisplay = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  color: white;
  font-size: 3rem;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  margin-bottom: 1rem;
`;

/**
 * ボタングループ
 */
export const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;