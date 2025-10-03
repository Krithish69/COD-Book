import { Chapter } from '../types/ebook';

export const chapters: Chapter[] = [
  {
    id: 'intro',
    title: 'Introduction to System Design',
    sections: [
      {
        id: 'intro-overview',
        title: 'Overview',
        content: [
          {
            type: 'text',
            data: 'Welcome to the comprehensive guide on System Design fundamentals. This eBook covers two critical topics that form the foundation of computer architecture and digital logic: Signed Number Representation and Logic Gates.'
          },
          {
            type: 'text',
            data: 'Understanding these concepts is essential for anyone pursuing computer science, computer engineering, or related fields. These principles are applied in CPU design, digital circuits, embedded systems, and software development.'
          },
          {
            type: 'heading',
            data: 'What You Will Learn'
          },
          {
            type: 'list',
            data: [
              'Number systems and their conversions',
              'How computers represent positive and negative numbers',
              'Boolean algebra and logical operations',
              'Different types of logic gates and their applications',
              'Real-world applications in modern computing systems'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'number-systems',
    title: 'Chapter 1: Number Systems',
    sections: [
      {
        id: 'ns-intro',
        title: '1.1 Introduction to Number Systems',
        content: [
          {
            type: 'text',
            data: 'A number system is a systematic way to represent numbers using a specific set of symbols or digits. The value of each digit depends on its position and the base (radix) of the number system.'
          },
          {
            type: 'heading',
            data: 'Common Number Systems in Computing'
          },
          {
            type: 'table',
            data: {
              headers: ['System', 'Base', 'Digits', 'Example'],
              rows: [
                ['Binary', '2', '0, 1', '1011₂ = 11₁₀'],
                ['Decimal', '10', '0-9', '255₁₀'],
                ['Octal', '8', '0-7', '377₈ = 255₁₀'],
                ['Hexadecimal', '16', '0-9, A-F', 'FF₁₆ = 255₁₀']
              ]
            }
          },
          {
            type: 'text',
            data: 'Binary is the fundamental number system in digital electronics and computing because electronic circuits can easily represent two states: ON (1) and OFF (0).'
          }
        ]
      },
      {
        id: 'ns-binary',
        title: '1.2 Binary Number System',
        content: [
          {
            type: 'text',
            data: 'Binary numbers use only two digits: 0 and 1. Each position represents a power of 2, starting from 2⁰ on the right.'
          },
          {
            type: 'heading',
            data: 'Binary Place Values'
          },
          {
            type: 'text',
            data: 'For an 8-bit binary number: 1 0 1 1 0 1 0 1'
          },
          {
            type: 'text',
            data: 'Position values: 128 + 0 + 32 + 16 + 0 + 4 + 0 + 1 = 181₁₀'
          },
          {
            type: 'interactive',
            data: { type: 'binary-converter' }
          }
        ]
      },
      {
        id: 'ns-hex',
        title: '1.3 Hexadecimal Number System',
        content: [
          {
            type: 'text',
            data: 'Hexadecimal (base-16) uses 16 symbols: 0-9 and A-F (where A=10, B=11, C=12, D=13, E=14, F=15). It provides a compact way to represent binary values.'
          },
          {
            type: 'text',
            data: 'One hexadecimal digit represents exactly 4 binary bits (a nibble), making conversion straightforward.'
          },
          {
            type: 'table',
            data: {
              headers: ['Hex', 'Binary', 'Decimal'],
              rows: [
                ['0', '0000', '0'],
                ['1', '0001', '1'],
                ['2', '0010', '2'],
                ['3', '0011', '3'],
                ['4', '0100', '4'],
                ['5', '0101', '5'],
                ['6', '0110', '6'],
                ['7', '0111', '7'],
                ['8', '1000', '8'],
                ['9', '1001', '9'],
                ['A', '1010', '10'],
                ['B', '1011', '11'],
                ['C', '1100', '12'],
                ['D', '1101', '13'],
                ['E', '1110', '14'],
                ['F', '1111', '15']
              ]
            }
          },
          {
            type: 'interactive',
            data: { type: 'hex-converter' }
          }
        ]
      },
      {
        id: 'ns-quiz',
        title: 'Chapter 1 Quiz',
        content: [
          {
            type: 'quiz',
            data: [
              {
                question: 'What is the decimal equivalent of binary 1101?',
                options: ['11', '12', '13', '14'],
                correctAnswer: 2,
                explanation: '1101₂ = 8 + 4 + 0 + 1 = 13₁₀'
              },
              {
                question: 'How many bits does one hexadecimal digit represent?',
                options: ['2 bits', '4 bits', '8 bits', '16 bits'],
                correctAnswer: 1,
                explanation: 'One hex digit represents exactly 4 binary bits (a nibble).'
              },
              {
                question: 'What is the hexadecimal representation of decimal 255?',
                options: ['EE', 'FF', '100', 'FE'],
                correctAnswer: 1,
                explanation: '255₁₀ = 15×16 + 15 = FF₁₆'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'signed-unsigned',
    title: 'Chapter 2: Signed vs Unsigned Numbers',
    sections: [
      {
        id: 'su-intro',
        title: '2.1 Understanding Signed and Unsigned Numbers',
        content: [
          {
            type: 'text',
            data: 'In computer systems, numbers can be represented as either signed (capable of representing both positive and negative values) or unsigned (only non-negative values).'
          },
          {
            type: 'heading',
            data: 'Unsigned Numbers'
          },
          {
            type: 'text',
            data: 'Unsigned integers use all available bits to represent magnitude. For an n-bit unsigned integer, the range is 0 to 2ⁿ-1.'
          },
          {
            type: 'text',
            data: 'Example (8-bit): Range is 0 to 255'
          },
          {
            type: 'heading',
            data: 'Signed Numbers'
          },
          {
            type: 'text',
            data: 'Signed integers reserve one bit (typically the leftmost bit) to indicate the sign. This reduces the magnitude range but allows representation of negative numbers.'
          },
          {
            type: 'text',
            data: 'Example (8-bit, two\'s complement): Range is -128 to +127'
          },
          {
            type: 'table',
            data: {
              headers: ['Bit Width', 'Unsigned Range', 'Signed Range (Two\'s Complement)'],
              rows: [
                ['8 bits', '0 to 255', '-128 to +127'],
                ['16 bits', '0 to 65,535', '-32,768 to +32,767'],
                ['32 bits', '0 to 4,294,967,295', '-2,147,483,648 to +2,147,483,647']
              ]
            }
          }
        ]
      },
      {
        id: 'su-applications',
        title: '2.2 When to Use Each Type',
        content: [
          {
            type: 'heading',
            data: 'Use Unsigned When:'
          },
          {
            type: 'list',
            data: [
              'Values are guaranteed to be non-negative (e.g., counts, sizes, ages)',
              'You need maximum positive range',
              'Working with bit manipulation or hardware addresses',
              'Memory efficiency is critical and negatives are impossible'
            ]
          },
          {
            type: 'heading',
            data: 'Use Signed When:'
          },
          {
            type: 'list',
            data: [
              'Values can be positive or negative (e.g., temperature, balance, coordinates)',
              'Arithmetic operations may produce negative results',
              'Following standard conventions (most languages default to signed)',
              'Need to represent differences or deltas'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'sign-magnitude',
    title: 'Chapter 3: Sign-Magnitude Representation',
    sections: [
      {
        id: 'sm-intro',
        title: '3.1 Sign-Magnitude Method',
        content: [
          {
            type: 'text',
            data: 'Sign-Magnitude is the simplest method to represent signed numbers. The leftmost bit (MSB) indicates the sign: 0 for positive, 1 for negative. The remaining bits represent the magnitude.'
          },
          {
            type: 'heading',
            data: 'Format (8-bit example)'
          },
          {
            type: 'text',
            data: 'S MMM MMMM'
          },
          {
            type: 'text',
            data: 'S = Sign bit (0=positive, 1=negative)'
          },
          {
            type: 'text',
            data: 'M = Magnitude bits'
          },
          {
            type: 'heading',
            data: 'Examples'
          },
          {
            type: 'table',
            data: {
              headers: ['Decimal', '8-bit Sign-Magnitude', 'Explanation'],
              rows: [
                ['+25', '0001 1001', 'Sign=0 (positive), Magnitude=25'],
                ['-25', '1001 1001', 'Sign=1 (negative), Magnitude=25'],
                ['+0', '0000 0000', 'Positive zero'],
                ['-0', '1000 0000', 'Negative zero (problematic!)']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Advantages'
          },
          {
            type: 'list',
            data: [
              'Simple and intuitive to understand',
              'Easy to determine sign (just check MSB)',
              'Symmetric range: -(2ⁿ⁻¹-1) to +(2ⁿ⁻¹-1)'
            ]
          },
          {
            type: 'heading',
            data: 'Disadvantages'
          },
          {
            type: 'list',
            data: [
              'Two representations for zero (+0 and -0)',
              'Addition and subtraction require complex hardware logic',
              'Not commonly used in modern CPUs',
              'Wastes one bit pattern'
            ]
          },
          {
            type: 'interactive',
            data: { type: 'sign-magnitude-converter' }
          }
        ]
      }
    ]
  },
  {
    id: 'ones-complement',
    title: 'Chapter 4: One\'s Complement Representation',
    sections: [
      {
        id: 'oc-intro',
        title: '4.1 One\'s Complement Method',
        content: [
          {
            type: 'text',
            data: 'One\'s Complement represents negative numbers by inverting all bits of the positive representation (flip all 0s to 1s and all 1s to 0s).'
          },
          {
            type: 'heading',
            data: 'How to Convert to One\'s Complement'
          },
          {
            type: 'list',
            data: [
              'Step 1: Write the binary representation of the positive number',
              'Step 2: Invert all bits (0→1, 1→0)'
            ]
          },
          {
            type: 'heading',
            data: 'Examples'
          },
          {
            type: 'table',
            data: {
              headers: ['Decimal', '8-bit One\'s Complement', 'Process'],
              rows: [
                ['+25', '0001 1001', 'Direct binary'],
                ['-25', '1110 0110', 'Inverted all bits of +25'],
                ['+0', '0000 0000', 'All zeros'],
                ['-0', '1111 1111', 'All ones (still a problem!)']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Range (n-bit)'
          },
          {
            type: 'text',
            data: '-(2ⁿ⁻¹-1) to +(2ⁿ⁻¹-1)'
          },
          {
            type: 'text',
            data: 'For 8-bit: -127 to +127'
          },
          {
            type: 'heading',
            data: 'Advantages'
          },
          {
            type: 'list',
            data: [
              'Easier arithmetic than sign-magnitude',
              'Simple negation operation (just invert bits)',
              'MSB still indicates sign'
            ]
          },
          {
            type: 'heading',
            data: 'Disadvantages'
          },
          {
            type: 'list',
            data: [
              'Still has two representations for zero',
              'Addition requires end-around carry',
              'Rarely used in modern systems'
            ]
          },
          {
            type: 'interactive',
            data: { type: 'ones-complement-converter' }
          }
        ]
      }
    ]
  },
  {
    id: 'twos-complement',
    title: 'Chapter 5: Two\'s Complement Representation',
    sections: [
      {
        id: 'tc-intro',
        title: '5.1 Two\'s Complement Method',
        content: [
          {
            type: 'text',
            data: 'Two\'s Complement is the most widely used method for representing signed integers in modern computers. It solves the dual-zero problem and simplifies arithmetic operations.'
          },
          {
            type: 'heading',
            data: 'How to Convert to Two\'s Complement'
          },
          {
            type: 'list',
            data: [
              'Method 1: Invert all bits (One\'s Complement) and add 1',
              'Method 2: Copy bits from right to left until and including the first 1, then invert remaining bits'
            ]
          },
          {
            type: 'heading',
            data: 'Examples'
          },
          {
            type: 'text',
            data: 'Converting +25 to -25 (8-bit):'
          },
          {
            type: 'code',
            data: `+25 = 0001 1001
One's Complement = 1110 0110
Add 1           = 1110 0111
Result: -25     = 1110 0111`
          },
          {
            type: 'table',
            data: {
              headers: ['Decimal', '8-bit Two\'s Complement'],
              rows: [
                ['+127', '0111 1111'],
                ['+25', '0001 1001'],
                ['+1', '0000 0001'],
                ['0', '0000 0000'],
                ['-1', '1111 1111'],
                ['-25', '1110 0111'],
                ['-128', '1000 0000']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Key Properties'
          },
          {
            type: 'list',
            data: [
              'Only ONE representation for zero',
              'Range (n-bit): -2ⁿ⁻¹ to +(2ⁿ⁻¹-1)',
              'MSB=0 means positive, MSB=1 means negative',
              'Asymmetric range (one more negative number)',
              'Addition and subtraction use same circuitry'
            ]
          },
          {
            type: 'heading',
            data: 'Why Two\'s Complement is Superior'
          },
          {
            type: 'list',
            data: [
              'Single representation for zero',
              'Simple hardware implementation',
              'Same addition/subtraction circuit for signed and unsigned',
              'No special cases for arithmetic',
              'Used in virtually all modern CPUs'
            ]
          },
          {
            type: 'interactive',
            data: { type: 'twos-complement-converter' }
          }
        ]
      },
      {
        id: 'tc-arithmetic',
        title: '5.2 Arithmetic with Two\'s Complement',
        content: [
          {
            type: 'heading',
            data: 'Addition'
          },
          {
            type: 'text',
            data: 'Add numbers normally. Discard any carry-out from the MSB.'
          },
          {
            type: 'code',
            data: `Example: 25 + (-18) in 8-bit
  0001 1001  (+25)
+ 1110 1110  (-18)
-----------
  0000 0111  (+7) ✓`
          },
          {
            type: 'heading',
            data: 'Subtraction'
          },
          {
            type: 'text',
            data: 'Convert subtrahend to negative (two\'s complement) and add.'
          },
          {
            type: 'code',
            data: `Example: 25 - 18 = 25 + (-18)
  0001 1001  (+25)
+ 1110 1110  (-18)
-----------
  0000 0111  (+7) ✓`
          },
          {
            type: 'heading',
            data: 'Overflow Detection'
          },
          {
            type: 'text',
            data: 'Overflow occurs when the result exceeds the representable range. Detection rules:'
          },
          {
            type: 'list',
            data: [
              'Positive + Positive = Negative (overflow)',
              'Negative + Negative = Positive (overflow)',
              'Positive + Negative = Never overflows'
            ]
          }
        ]
      },
      {
        id: 'tc-quiz',
        title: 'Chapter 5 Quiz',
        content: [
          {
            type: 'quiz',
            data: [
              {
                question: 'What is the 8-bit two\'s complement representation of -15?',
                options: ['1000 1111', '1111 0000', '1111 0001', '0000 1111'],
                correctAnswer: 2,
                explanation: '+15 = 0000 1111, invert = 1111 0000, add 1 = 1111 0001'
              },
              {
                question: 'What is the main advantage of two\'s complement over sign-magnitude?',
                options: ['Larger range', 'Only one zero', 'Easier to understand', 'Uses fewer bits'],
                correctAnswer: 1,
                explanation: 'Two\'s complement has only one representation for zero, simplifying arithmetic operations.'
              },
              {
                question: 'In 8-bit two\'s complement, what is the range of representable numbers?',
                options: ['-127 to +127', '-128 to +127', '-128 to +128', '-255 to +255'],
                correctAnswer: 1,
                explanation: 'Range is -2⁷ to +(2⁷-1) = -128 to +127'
              },
              {
                question: 'What is the decimal value of 8-bit two\'s complement 1111 1111?',
                options: ['-1', '-127', '-128', '255'],
                correctAnswer: 0,
                explanation: '1111 1111 represents -1 in two\'s complement (all bits set).'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'excess',
    title: 'Chapter 6: Excess (Bias) Representation',
    sections: [
      {
        id: 'ex-intro',
        title: '6.1 Excess/Bias Notation',
        content: [
          {
            type: 'text',
            data: 'Excess notation (also called bias or offset binary) represents signed numbers by adding a bias value to the actual number. This shifts the entire range so that the most negative number is represented by all zeros.'
          },
          {
            type: 'heading',
            data: 'How It Works'
          },
          {
            type: 'text',
            data: 'For n-bit representation, the bias is typically 2ⁿ⁻¹ (called Excess-2ⁿ⁻¹).'
          },
          {
            type: 'text',
            data: 'Formula: Representation = Actual_Value + Bias'
          },
          {
            type: 'heading',
            data: 'Example: Excess-128 (8-bit with bias=128)'
          },
          {
            type: 'table',
            data: {
              headers: ['Decimal Value', 'Add Bias (+128)', 'Binary Representation'],
              rows: [
                ['-128', '0', '0000 0000'],
                ['-1', '127', '0111 1111'],
                ['0', '128', '1000 0000'],
                ['+1', '129', '1000 0001'],
                ['+127', '255', '1111 1111']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Key Properties'
          },
          {
            type: 'list',
            data: [
              'All zeros represents the most negative number',
              'All ones represents the most positive number',
              'Natural ordering: binary comparison works for signed values',
              'Single representation for zero',
              'Symmetric around the bias point'
            ]
          },
          {
            type: 'heading',
            data: 'Applications'
          },
          {
            type: 'list',
            data: [
              'IEEE 754 floating-point exponent representation',
              'Applications requiring easy magnitude comparison',
              'Digital signal processing',
              'Some specialized hardware systems'
            ]
          },
          {
            type: 'heading',
            data: 'Advantages'
          },
          {
            type: 'list',
            data: [
              'Simple comparison operations (can treat as unsigned)',
              'No special case for zero',
              'Useful for floating-point exponents'
            ]
          },
          {
            type: 'heading',
            data: 'Disadvantages'
          },
          {
            type: 'list',
            data: [
              'Arithmetic operations require bias adjustment',
              'Less intuitive than two\'s complement',
              'Not used for general integer arithmetic'
            ]
          },
          {
            type: 'interactive',
            data: { type: 'excess-converter' }
          }
        ]
      },
      {
        id: 'ex-comparison',
        title: '6.2 Comparison of All Methods',
        content: [
          {
            type: 'heading',
            data: 'Summary Table: 4-bit Signed Representations'
          },
          {
            type: 'table',
            data: {
              headers: ['Decimal', 'Sign-Mag', 'One\'s Comp', 'Two\'s Comp', 'Excess-8'],
              rows: [
                ['+7', '0111', '0111', '0111', '1111'],
                ['+6', '0110', '0110', '0110', '1110'],
                ['+5', '0101', '0101', '0101', '1101'],
                ['+4', '0100', '0100', '0100', '1100'],
                ['+3', '0011', '0011', '0011', '1011'],
                ['+2', '0010', '0010', '0010', '1010'],
                ['+1', '0001', '0001', '0001', '1001'],
                ['0', '0000', '0000', '0000', '1000'],
                ['-0', '1000', '1111', '-', '-'],
                ['-1', '1001', '1110', '1111', '0111'],
                ['-2', '1010', '1101', '1110', '0110'],
                ['-3', '1011', '1100', '1101', '0101'],
                ['-4', '1100', '1011', '1100', '0100'],
                ['-5', '1101', '1010', '1011', '0011'],
                ['-6', '1110', '1001', '1010', '0010'],
                ['-7', '1111', '1000', '1001', '0001'],
                ['-8', '-', '-', '1000', '0000']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Quick Comparison'
          },
          {
            type: 'table',
            data: {
              headers: ['Method', 'Zero Count', 'Range (n-bit)', 'Modern Usage', 'Complexity'],
              rows: [
                ['Sign-Magnitude', '2', '-(2ⁿ⁻¹-1) to +(2ⁿ⁻¹-1)', 'Rare', 'High'],
                ['One\'s Complement', '2', '-(2ⁿ⁻¹-1) to +(2ⁿ⁻¹-1)', 'Obsolete', 'Medium'],
                ['Two\'s Complement', '1', '-2ⁿ⁻¹ to +(2ⁿ⁻¹-1)', 'Standard', 'Low'],
                ['Excess/Bias', '1', '-2ⁿ⁻¹ to +(2ⁿ⁻¹-1)', 'FP Exponents', 'Medium']
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'boolean-algebra',
    title: 'Chapter 7: Introduction to Boolean Algebra',
    sections: [
      {
        id: 'ba-intro',
        title: '7.1 Fundamentals of Boolean Algebra',
        content: [
          {
            type: 'text',
            data: 'Boolean Algebra is a branch of mathematics that deals with binary variables and logical operations. Developed by George Boole in 1854, it forms the theoretical foundation of digital logic and computer design.'
          },
          {
            type: 'heading',
            data: 'Boolean Values'
          },
          {
            type: 'text',
            data: 'Only two possible values exist:'
          },
          {
            type: 'list',
            data: [
              'TRUE (1, HIGH, ON)',
              'FALSE (0, LOW, OFF)'
            ]
          },
          {
            type: 'heading',
            data: 'Basic Operations'
          },
          {
            type: 'table',
            data: {
              headers: ['Operation', 'Symbol', 'Description', 'Example'],
              rows: [
                ['AND', '· or ∧', 'True if both inputs true', 'A · B'],
                ['OR', '+ or ∨', 'True if any input true', 'A + B'],
                ['NOT', '\' or ¬ or ‾', 'Inverts the input', 'A\' or Ā']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Fundamental Laws'
          },
          {
            type: 'text',
            data: 'Identity Laws:'
          },
          {
            type: 'code',
            data: `A + 0 = A
A · 1 = A`
          },
          {
            type: 'text',
            data: 'Null Laws:'
          },
          {
            type: 'code',
            data: `A + 1 = 1
A · 0 = 0`
          },
          {
            type: 'text',
            data: 'Idempotent Laws:'
          },
          {
            type: 'code',
            data: `A + A = A
A · A = A`
          },
          {
            type: 'text',
            data: 'Complement Laws:'
          },
          {
            type: 'code',
            data: `A + A' = 1
A · A' = 0
(A')' = A`
          },
          {
            type: 'text',
            data: 'Commutative Laws:'
          },
          {
            type: 'code',
            data: `A + B = B + A
A · B = B · A`
          },
          {
            type: 'text',
            data: 'Associative Laws:'
          },
          {
            type: 'code',
            data: `(A + B) + C = A + (B + C)
(A · B) · C = A · (B · C)`
          },
          {
            type: 'text',
            data: 'Distributive Laws:'
          },
          {
            type: 'code',
            data: `A · (B + C) = (A · B) + (A · C)
A + (B · C) = (A + B) · (A + C)`
          },
          {
            type: 'text',
            data: 'De Morgan\'s Theorems (Very Important!):'
          },
          {
            type: 'code',
            data: `(A + B)' = A' · B'
(A · B)' = A' + B'`
          }
        ]
      },
      {
        id: 'ba-truth-tables',
        title: '7.2 Truth Tables',
        content: [
          {
            type: 'text',
            data: 'A truth table is a mathematical table used to represent the output of a Boolean function for all possible input combinations.'
          },
          {
            type: 'heading',
            data: 'Basic Operations Truth Tables'
          },
          {
            type: 'text',
            data: 'AND Operation (A · B):'
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'B', 'A · B'],
              rows: [
                ['0', '0', '0'],
                ['0', '1', '0'],
                ['1', '0', '0'],
                ['1', '1', '1']
              ]
            }
          },
          {
            type: 'text',
            data: 'OR Operation (A + B):'
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'B', 'A + B'],
              rows: [
                ['0', '0', '0'],
                ['0', '1', '1'],
                ['1', '0', '1'],
                ['1', '1', '1']
              ]
            }
          },
          {
            type: 'text',
            data: 'NOT Operation (A\'):'
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'A\''],
              rows: [
                ['0', '1'],
                ['1', '0']
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'basic-gates',
    title: 'Chapter 8: Basic Logic Gates',
    sections: [
      {
        id: 'bg-and',
        title: '8.1 AND Gate',
        content: [
          {
            type: 'text',
            data: 'The AND gate outputs HIGH (1) only when ALL inputs are HIGH. It implements logical multiplication.'
          },
          {
            type: 'heading',
            data: 'Symbol and Truth Table'
          },
          {
            type: 'text',
            data: 'Boolean Expression: Y = A · B (or Y = A AND B)'
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'B', 'Y = A·B'],
              rows: [
                ['0', '0', '0'],
                ['0', '1', '0'],
                ['1', '0', '0'],
                ['1', '1', '1']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Key Characteristics'
          },
          {
            type: 'list',
            data: [
              'Output is 1 only when A=1 AND B=1',
              'Acts as a logical multiplication',
              'Can have 2 or more inputs',
              'Used for masking, enabling signals'
            ]
          },
          {
            type: 'heading',
            data: 'Real-World Applications'
          },
          {
            type: 'list',
            data: [
              'Safety systems: Machine runs only if guard is closed AND start button is pressed',
              'Access control: Door opens only if valid card AND correct PIN',
              'Bit masking in software',
              'Enable/disable circuits'
            ]
          },
          {
            type: 'interactive',
            data: { type: 'gate-simulator', gate: 'AND' }
          }
        ]
      },
      {
        id: 'bg-or',
        title: '8.2 OR Gate',
        content: [
          {
            type: 'text',
            data: 'The OR gate outputs HIGH (1) when AT LEAST ONE input is HIGH. It implements logical addition.'
          },
          {
            type: 'heading',
            data: 'Symbol and Truth Table'
          },
          {
            type: 'text',
            data: 'Boolean Expression: Y = A + B (or Y = A OR B)'
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'B', 'Y = A+B'],
              rows: [
                ['0', '0', '0'],
                ['0', '1', '1'],
                ['1', '0', '1'],
                ['1', '1', '1']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Key Characteristics'
          },
          {
            type: 'list',
            data: [
              'Output is 1 when A=1 OR B=1 OR both',
              'Acts as logical addition',
              'Can have 2 or more inputs',
              'Used for combining signals'
            ]
          },
          {
            type: 'heading',
            data: 'Real-World Applications'
          },
          {
            type: 'list',
            data: [
              'Alarm systems: Trigger if motion detected OR door opened',
              'Multiple input sources: Output active from sensor1 OR sensor2',
              'Error detection: Flag error if condition1 OR condition2 fails',
              'Interrupt handling in CPUs'
            ]
          },
          {
            type: 'interactive',
            data: { type: 'gate-simulator', gate: 'OR' }
          }
        ]
      },
      {
        id: 'bg-not',
        title: '8.3 NOT Gate (Inverter)',
        content: [
          {
            type: 'text',
            data: 'The NOT gate inverts its input. If input is HIGH, output is LOW, and vice versa. Also called an inverter.'
          },
          {
            type: 'heading',
            data: 'Symbol and Truth Table'
          },
          {
            type: 'text',
            data: 'Boolean Expression: Y = A\' (or Y = NOT A or Y = Ā)'
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'Y = A\''],
              rows: [
                ['0', '1'],
                ['1', '0']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Key Characteristics'
          },
          {
            type: 'list',
            data: [
              'Only one input, one output',
              'Simplest logic gate',
              'Inverts/complements the input',
              'Building block for other gates'
            ]
          },
          {
            type: 'heading',
            data: 'Real-World Applications'
          },
          {
            type: 'list',
            data: [
              'Signal inversion in circuits',
              'Creating complementary signals',
              'Active-low logic conversion',
              'Building other gates (NAND, NOR)'
            ]
          },
          {
            type: 'interactive',
            data: { type: 'gate-simulator', gate: 'NOT' }
          }
        ]
      }
    ]
  },
  {
    id: 'universal-gates',
    title: 'Chapter 9: Universal Gates',
    sections: [
      {
        id: 'ug-nand',
        title: '9.1 NAND Gate',
        content: [
          {
            type: 'text',
            data: 'NAND (NOT-AND) gate is the complement of AND gate. It outputs LOW only when ALL inputs are HIGH. NAND is called a "universal gate" because any Boolean function can be implemented using only NAND gates.'
          },
          {
            type: 'heading',
            data: 'Symbol and Truth Table'
          },
          {
            type: 'text',
            data: 'Boolean Expression: Y = (A · B)\' or Y = A NAND B'
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'B', 'Y = (A·B)\''],
              rows: [
                ['0', '0', '1'],
                ['0', '1', '1'],
                ['1', '0', '1'],
                ['1', '1', '0']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Why NAND is Universal'
          },
          {
            type: 'text',
            data: 'You can create any gate using only NAND gates:'
          },
          {
            type: 'code',
            data: `NOT: A NAND A = A'
AND: (A NAND B) NAND (A NAND B) = A·B
OR: (A NAND A) NAND (B NAND B) = A+B`
          },
          {
            type: 'heading',
            data: 'Advantages'
          },
          {
            type: 'list',
            data: [
              'Universal functionality (can build any circuit)',
              'Simpler and faster than AND-NOT combination in hardware',
              'Lower component count in IC design',
              'Widely available and inexpensive'
            ]
          },
          {
            type: 'heading',
            data: 'Applications'
          },
          {
            type: 'list',
            data: [
              'CPU arithmetic logic units (ALUs)',
              'Memory circuits (SR latches, flip-flops)',
              'Simplifying complex logic circuits',
              'Prototyping (can implement any function)'
            ]
          },
          {
            type: 'interactive',
            data: { type: 'gate-simulator', gate: 'NAND' }
          }
        ]
      },
      {
        id: 'ug-nor',
        title: '9.2 NOR Gate',
        content: [
          {
            type: 'text',
            data: 'NOR (NOT-OR) gate is the complement of OR gate. It outputs HIGH only when ALL inputs are LOW. Like NAND, NOR is also a universal gate.'
          },
          {
            type: 'heading',
            data: 'Symbol and Truth Table'
          },
          {
            type: 'text',
            data: 'Boolean Expression: Y = (A + B)\' or Y = A NOR B'
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'B', 'Y = (A+B)\''],
              rows: [
                ['0', '0', '1'],
                ['0', '1', '0'],
                ['1', '0', '0'],
                ['1', '1', '0']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Why NOR is Universal'
          },
          {
            type: 'text',
            data: 'You can create any gate using only NOR gates:'
          },
          {
            type: 'code',
            data: `NOT: A NOR A = A'
OR: (A NOR B) NOR (A NOR B) = A+B
AND: (A NOR A) NOR (B NOR B) = A·B`
          },
          {
            type: 'heading',
            data: 'NAND vs NOR'
          },
          {
            type: 'table',
            data: {
              headers: ['Aspect', 'NAND', 'NOR'],
              rows: [
                ['Default output', 'HIGH (1)', 'HIGH (1)'],
                ['0 when', 'All inputs HIGH', 'Any input HIGH'],
                ['Typical use', 'More common', 'SR latches, memory'],
                ['Speed', 'Slightly faster', 'Slightly slower'],
                ['Availability', 'Very common', 'Common']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Applications'
          },
          {
            type: 'list',
            data: [
              'SR latch and flip-flop circuits',
              'Memory elements',
              'Control logic circuits',
              'Alternative to NAND in some designs'
            ]
          },
          {
            type: 'interactive',
            data: { type: 'gate-simulator', gate: 'NOR' }
          }
        ]
      }
    ]
  },
  {
    id: 'derived-gates',
    title: 'Chapter 10: Derived Gates',
    sections: [
      {
        id: 'dg-xor',
        title: '10.1 XOR Gate (Exclusive OR)',
        content: [
          {
            type: 'text',
            data: 'XOR (Exclusive OR) gate outputs HIGH when inputs are DIFFERENT. It\'s called "exclusive" because it excludes the case where both inputs are HIGH (unlike regular OR).'
          },
          {
            type: 'heading',
            data: 'Symbol and Truth Table'
          },
          {
            type: 'text',
            data: 'Boolean Expression: Y = A ⊕ B = A\'B + AB\''
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'B', 'Y = A⊕B'],
              rows: [
                ['0', '0', '0'],
                ['0', '1', '1'],
                ['1', '0', '1'],
                ['1', '1', '0']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Key Properties'
          },
          {
            type: 'list',
            data: [
              'Output is 1 when inputs are different',
              'Output is 0 when inputs are same',
              'Also known as "difference detector"',
              'Commutative: A⊕B = B⊕A',
              'Associative: (A⊕B)⊕C = A⊕(B⊕C)'
            ]
          },
          {
            type: 'heading',
            data: 'Important XOR Properties'
          },
          {
            type: 'code',
            data: `A ⊕ 0 = A
A ⊕ 1 = A'
A ⊕ A = 0
A ⊕ A' = 1
A ⊕ B ⊕ B = A`
          },
          {
            type: 'heading',
            data: 'Applications'
          },
          {
            type: 'list',
            data: [
              'Binary addition (half adder, full adder)',
              'Parity checking and error detection',
              'Encryption and cryptography',
              'Comparators and equality detectors',
              'Pseudo-random number generation',
              'Data encoding/decoding'
            ]
          },
          {
            type: 'interactive',
            data: { type: 'gate-simulator', gate: 'XOR' }
          }
        ]
      },
      {
        id: 'dg-xnor',
        title: '10.2 XNOR Gate (Exclusive NOR)',
        content: [
          {
            type: 'text',
            data: 'XNOR (Exclusive NOR) gate is the complement of XOR. It outputs HIGH when inputs are THE SAME. Also called an "equality detector" or "equivalence gate".'
          },
          {
            type: 'heading',
            data: 'Symbol and Truth Table'
          },
          {
            type: 'text',
            data: 'Boolean Expression: Y = (A ⊕ B)\' = AB + A\'B\''
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'B', 'Y = (A⊕B)\''],
              rows: [
                ['0', '0', '1'],
                ['0', '1', '0'],
                ['1', '0', '0'],
                ['1', '1', '1']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Key Properties'
          },
          {
            type: 'list',
            data: [
              'Output is 1 when inputs are same',
              'Output is 0 when inputs are different',
              'Also known as "equality detector"',
              'Opposite behavior of XOR'
            ]
          },
          {
            type: 'heading',
            data: 'Applications'
          },
          {
            type: 'list',
            data: [
              'Equality comparison circuits',
              'Data verification systems',
              'Pattern matching',
              'Error detection complementary to XOR',
              'Digital communication systems'
            ]
          },
          {
            type: 'heading',
            data: 'XOR vs XNOR Summary'
          },
          {
            type: 'table',
            data: {
              headers: ['Gate', 'Output 1 When', 'Use Case'],
              rows: [
                ['XOR', 'Inputs DIFFERENT', 'Difference detection'],
                ['XNOR', 'Inputs SAME', 'Equality detection']
              ]
            }
          },
          {
            type: 'interactive',
            data: { type: 'gate-simulator', gate: 'XNOR' }
          }
        ]
      },
      {
        id: 'dg-quiz',
        title: 'Chapter 10 Quiz',
        content: [
          {
            type: 'quiz',
            data: [
              {
                question: 'What is the output of XOR gate when both inputs are 1?',
                options: ['0', '1', 'undefined', 'depends on previous state'],
                correctAnswer: 0,
                explanation: 'XOR outputs 0 when inputs are the same (both 0 or both 1).'
              },
              {
                question: 'Which gate is best for detecting equality between two inputs?',
                options: ['AND', 'OR', 'XOR', 'XNOR'],
                correctAnswer: 3,
                explanation: 'XNOR outputs 1 when inputs are equal, making it perfect for equality detection.'
              },
              {
                question: 'What is the result of A ⊕ A (A XOR A)?',
                options: ['0', '1', 'A', 'A\''],
                correctAnswer: 0,
                explanation: 'A ⊕ A always equals 0 because XOR outputs 0 when inputs are same.'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'gate-combinations',
    title: 'Chapter 11: Logic Gate Combinations',
    sections: [
      {
        id: 'gc-half-adder',
        title: '11.1 Half Adder',
        content: [
          {
            type: 'text',
            data: 'A half adder is a combinational circuit that adds two single-bit binary numbers and produces a sum and carry output.'
          },
          {
            type: 'heading',
            data: 'Truth Table'
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'B', 'Sum', 'Carry'],
              rows: [
                ['0', '0', '0', '0'],
                ['0', '1', '1', '0'],
                ['1', '0', '1', '0'],
                ['1', '1', '0', '1']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Boolean Expressions'
          },
          {
            type: 'code',
            data: `Sum = A ⊕ B (XOR gate)
Carry = A · B (AND gate)`
          },
          {
            type: 'heading',
            data: 'Implementation'
          },
          {
            type: 'text',
            data: 'A half adder requires:'
          },
          {
            type: 'list',
            data: [
              '1 XOR gate (for sum)',
              '1 AND gate (for carry)'
            ]
          },
          {
            type: 'heading',
            data: 'Limitation'
          },
          {
            type: 'text',
            data: 'Cannot handle carry-in from previous addition, so it can only add the least significant bits. For multi-bit addition, we need full adders.'
          },
          {
            type: 'interactive',
            data: { type: 'half-adder-simulator' }
          }
        ]
      },
      {
        id: 'gc-full-adder',
        title: '11.2 Full Adder',
        content: [
          {
            type: 'text',
            data: 'A full adder adds three bits: two significant bits (A and B) and a carry-in (Cin). It produces a sum and carry-out (Cout).'
          },
          {
            type: 'heading',
            data: 'Truth Table'
          },
          {
            type: 'table',
            data: {
              headers: ['A', 'B', 'Cin', 'Sum', 'Cout'],
              rows: [
                ['0', '0', '0', '0', '0'],
                ['0', '0', '1', '1', '0'],
                ['0', '1', '0', '1', '0'],
                ['0', '1', '1', '0', '1'],
                ['1', '0', '0', '1', '0'],
                ['1', '0', '1', '0', '1'],
                ['1', '1', '0', '0', '1'],
                ['1', '1', '1', '1', '1']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Boolean Expressions'
          },
          {
            type: 'code',
            data: `Sum = A ⊕ B ⊕ Cin
Cout = (A · B) + (Cin · (A ⊕ B))`
          },
          {
            type: 'heading',
            data: 'Implementation Using Half Adders'
          },
          {
            type: 'text',
            data: 'A full adder can be built using two half adders and one OR gate:'
          },
          {
            type: 'list',
            data: [
              'First half adder: adds A and B',
              'Second half adder: adds the sum from first HA with Cin',
              'OR gate: combines carry outputs from both HAs'
            ]
          },
          {
            type: 'heading',
            data: 'Applications'
          },
          {
            type: 'list',
            data: [
              'Multi-bit binary addition',
              'ALU (Arithmetic Logic Unit) in CPUs',
              'Digital calculators',
              'Ripple carry adders, carry lookahead adders'
            ]
          },
          {
            type: 'interactive',
            data: { type: 'full-adder-simulator' }
          }
        ]
      },
      {
        id: 'gc-multiplexer',
        title: '11.3 Multiplexer (MUX)',
        content: [
          {
            type: 'text',
            data: 'A multiplexer is a combinational circuit that selects one of many input signals and forwards it to a single output line. Think of it as a digital switch.'
          },
          {
            type: 'heading',
            data: '2-to-1 Multiplexer'
          },
          {
            type: 'text',
            data: 'Has 2 data inputs (I0, I1), 1 select line (S), and 1 output (Y).'
          },
          {
            type: 'table',
            data: {
              headers: ['S', 'Y'],
              rows: [
                ['0', 'I0'],
                ['1', 'I1']
              ]
            }
          },
          {
            type: 'text',
            data: 'Boolean Expression: Y = S\'·I0 + S·I1'
          },
          {
            type: 'heading',
            data: '4-to-1 Multiplexer'
          },
          {
            type: 'text',
            data: 'Has 4 data inputs (I0-I3), 2 select lines (S1, S0), and 1 output.'
          },
          {
            type: 'table',
            data: {
              headers: ['S1', 'S0', 'Y'],
              rows: [
                ['0', '0', 'I0'],
                ['0', '1', 'I1'],
                ['1', '0', 'I2'],
                ['1', '1', 'I3']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Applications'
          },
          {
            type: 'list',
            data: [
              'Data routing in processors',
              'Implementing Boolean functions',
              'Data selection in memory systems',
              'Communication systems (channel selection)',
              'Digital signal processing'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'applications',
    title: 'Chapter 12: Real-World Applications',
    sections: [
      {
        id: 'app-cpu',
        title: '12.1 Applications in CPU Design',
        content: [
          {
            type: 'heading',
            data: 'Arithmetic Logic Unit (ALU)'
          },
          {
            type: 'text',
            data: 'The ALU is the computational heart of a CPU, performing arithmetic and logical operations. It extensively uses:'
          },
          {
            type: 'list',
            data: [
              'Full adders for addition and subtraction (using two\'s complement)',
              'XOR gates for bitwise operations',
              'AND, OR, NOT gates for logical operations',
              'Multiplexers to select operations based on opcode'
            ]
          },
          {
            type: 'heading',
            data: 'Register Implementation'
          },
          {
            type: 'text',
            data: 'CPU registers store data using flip-flops, which are built from:'
          },
          {
            type: 'list',
            data: [
              'NAND or NOR gates forming SR latches',
              'NOT gates for signal inversion',
              'AND gates for clock gating and enable signals'
            ]
          },
          {
            type: 'heading',
            data: 'Control Unit'
          },
          {
            type: 'text',
            data: 'Uses complex combinational logic (gates) to:'
          },
          {
            type: 'list',
            data: [
              'Decode instructions',
              'Generate control signals',
              'Coordinate data flow between components',
              'Implement state machines'
            ]
          }
        ]
      },
      {
        id: 'app-memory',
        title: '12.2 Memory Systems',
        content: [
          {
            type: 'heading',
            data: 'RAM (Random Access Memory)'
          },
          {
            type: 'text',
            data: 'Each memory cell in SRAM is essentially a latch circuit made from gates:'
          },
          {
            type: 'list',
            data: [
              'NOR or NAND gates form the storage element',
              'AND gates for address decoding',
              'NOT gates for bit line drivers',
              'Multiplexers for data routing'
            ]
          },
          {
            type: 'heading',
            data: 'Address Decoding'
          },
          {
            type: 'text',
            data: 'Uses combinations of gates to select specific memory locations:'
          },
          {
            type: 'list',
            data: [
              'AND gates combine address bits',
              'NOT gates for address inversion',
              'Decoder circuits built from basic gates'
            ]
          },
          {
            type: 'heading',
            data: 'Cache Memory'
          },
          {
            type: 'text',
            data: 'Tag comparison and hit/miss logic uses:'
          },
          {
            type: 'list',
            data: [
              'XNOR gates for bit-by-bit comparison',
              'AND gates to combine comparison results',
              'OR gates for cache hit detection'
            ]
          }
        ]
      },
      {
        id: 'app-communications',
        title: '12.3 Digital Communications',
        content: [
          {
            type: 'heading',
            data: 'Error Detection (Parity)'
          },
          {
            type: 'text',
            data: 'XOR gates are chained to compute parity bits for error detection in:'
          },
          {
            type: 'list',
            data: [
              'Serial communication (UART, RS-232)',
              'Network protocols (Ethernet, TCP/IP)',
              'Storage systems (RAID)',
              'Memory systems (ECC RAM)'
            ]
          },
          {
            type: 'heading',
            data: 'Encryption'
          },
          {
            type: 'text',
            data: 'Cryptographic algorithms use XOR operations extensively:'
          },
          {
            type: 'list',
            data: [
              'Stream ciphers (XOR plaintext with key stream)',
              'Block ciphers (substitution and permutation networks)',
              'Hash functions',
              'Random number generation'
            ]
          },
          {
            type: 'heading',
            data: 'Data Encoding'
          },
          {
            type: 'text',
            data: 'Logic gates implement various encoding schemes:'
          },
          {
            type: 'list',
            data: [
              'Manchester encoding (XOR with clock)',
              'Hamming codes (error correction)',
              'Gray codes (adjacent values differ by one bit)',
              'Data scrambling'
            ]
          }
        ]
      },
      {
        id: 'app-embedded',
        title: '12.4 Embedded Systems',
        content: [
          {
            type: 'heading',
            data: 'Sensor Interfacing'
          },
          {
            type: 'list',
            data: [
              'AND gates for sensor fusion (multiple sensors must agree)',
              'OR gates for alarm systems (any sensor triggers alert)',
              'NOT gates for active-low signal conversion',
              'XOR gates for change detection'
            ]
          },
          {
            type: 'heading',
            data: 'Motor Control'
          },
          {
            type: 'list',
            data: [
              'H-bridge circuits use gates for direction control',
              'PWM generation uses logic circuits',
              'Safety interlocks use AND gates',
              'Encoder processing uses XOR gates'
            ]
          },
          {
            type: 'heading',
            data: 'IoT Devices'
          },
          {
            type: 'list',
            data: [
              'Low-power state machines built from gates',
              'Protocol handlers (I2C, SPI, UART)',
              'Interrupt logic circuits',
              'Power management logic'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'practice',
    title: 'Chapter 13: Practice Problems',
    sections: [
      {
        id: 'pr-number-conv',
        title: '13.1 Number System Conversions',
        content: [
          {
            type: 'heading',
            data: 'Practice Problems'
          },
          {
            type: 'text',
            data: '1. Convert binary 1011101 to decimal'
          },
          {
            type: 'text',
            data: '2. Convert decimal 156 to binary'
          },
          {
            type: 'text',
            data: '3. Convert hexadecimal A3F to binary'
          },
          {
            type: 'text',
            data: '4. Convert binary 11010110 to hexadecimal'
          },
          {
            type: 'text',
            data: '5. What is the decimal value of hex 2C?'
          },
          {
            type: 'heading',
            data: 'Solutions'
          },
          {
            type: 'code',
            data: `1. 1011101₂ = 64+32+16+8+4+1 = 93₁₀

2. 156₁₀ = 10011100₂
   (156÷2=78 R0, 78÷2=39 R0, 39÷2=19 R1,
    19÷2=9 R1, 9÷2=4 R1, 4÷2=2 R0, 2÷2=1 R0, 1÷2=0 R1)

3. A3F₁₆ = 1010 0011 1111₂
   (A=1010, 3=0011, F=1111)

4. 11010110₂ = D6₁₆
   (1101=D, 0110=6)

5. 2C₁₆ = 2×16 + 12 = 44₁₀`
          }
        ]
      },
      {
        id: 'pr-signed',
        title: '13.2 Signed Number Representation',
        content: [
          {
            type: 'heading',
            data: 'Practice Problems'
          },
          {
            type: 'text',
            data: '1. Represent -42 in 8-bit two\'s complement'
          },
          {
            type: 'text',
            data: '2. What decimal value does 1101 0101 represent in 8-bit two\'s complement?'
          },
          {
            type: 'text',
            data: '3. Perform 45 - 23 using 8-bit two\'s complement'
          },
          {
            type: 'text',
            data: '4. Convert -30 to 8-bit sign-magnitude'
          },
          {
            type: 'text',
            data: '5. What is -15 in 8-bit Excess-128?'
          },
          {
            type: 'heading',
            data: 'Solutions'
          },
          {
            type: 'code',
            data: `1. -42 in 8-bit two's complement:
   +42 = 0010 1010
   Invert = 1101 0101
   Add 1 = 1101 0110
   Answer: 1101 0110

2. 1101 0101 in two's complement:
   MSB=1, so negative
   Invert: 0010 1010
   Add 1: 0010 1011 = 43
   Answer: -43₁₀

3. 45 - 23 = 45 + (-23):
   +45 = 0010 1101
   +23 = 0001 0111
   -23 = 1110 1001 (two's complement)
   Add: 0010 1101 + 1110 1001 = 0001 0110 = 22₁₀ ✓

4. -30 in sign-magnitude:
   30 = 0001 1110
   Set sign bit = 1001 1110

5. -15 in Excess-128:
   -15 + 128 = 113
   113₁₀ = 0111 0001₂`
          }
        ]
      },
      {
        id: 'pr-boolean',
        title: '13.3 Boolean Algebra Simplification',
        content: [
          {
            type: 'heading',
            data: 'Practice Problems'
          },
          {
            type: 'text',
            data: 'Simplify the following Boolean expressions:'
          },
          {
            type: 'text',
            data: '1. A + A·B'
          },
          {
            type: 'text',
            data: '2. A·(A + B)'
          },
          {
            type: 'text',
            data: '3. (A + B)·(A + C)'
          },
          {
            type: 'text',
            data: '4. A·B + A·B\''
          },
          {
            type: 'text',
            data: '5. (A + B)\'·(A\' + C)\''
          },
          {
            type: 'heading',
            data: 'Solutions'
          },
          {
            type: 'code',
            data: `1. A + A·B = A·(1 + B) = A·1 = A
   (Absorption law)

2. A·(A + B) = A·A + A·B = A + A·B = A
   (Distributive + Absorption)

3. (A + B)·(A + C) = A + B·C
   (Distributive law)

4. A·B + A·B' = A·(B + B') = A·1 = A
   (Complement law)

5. (A + B)'·(A' + C)' = A'·B'·A·C' = 0
   (De Morgan's + A·A' = 0)`
          }
        ]
      },
      {
        id: 'pr-gates',
        title: '13.4 Logic Gate Problems',
        content: [
          {
            type: 'heading',
            data: 'Practice Problems'
          },
          {
            type: 'text',
            data: '1. Design a circuit using only NAND gates that implements Y = A + B'
          },
          {
            type: 'text',
            data: '2. What is the output of: (A NAND B) NOR (C NAND D) when A=1, B=1, C=0, D=1?'
          },
          {
            type: 'text',
            data: '3. Create a truth table for Y = A·B + B\'·C'
          },
          {
            type: 'text',
            data: '4. Implement Y = A⊕B⊕C using only basic gates'
          },
          {
            type: 'text',
            data: '5. How many 2-input NAND gates are needed to implement a 2-to-1 MUX?'
          },
          {
            type: 'heading',
            data: 'Solutions'
          },
          {
            type: 'code',
            data: `1. Y = A + B using NAND:
   A' = A NAND A
   B' = B NAND B
   Y = A' NAND B' = (A')' + (B')' = A + B

2. Step by step:
   A NAND B = 1 NAND 1 = 0
   C NAND D = 0 NAND 1 = 1
   0 NOR 1 = 0
   Answer: 0

3. Truth table for Y = A·B + B'·C:
   A | B | C | A·B | B' | B'·C | Y
   0 | 0 | 0 |  0  | 1  |  0   | 0
   0 | 0 | 1 |  0  | 1  |  1   | 1
   0 | 1 | 0 |  0  | 0  |  0   | 0
   0 | 1 | 1 |  0  | 0  |  0   | 0
   1 | 0 | 0 |  0  | 1  |  0   | 0
   1 | 0 | 1 |  0  | 1  |  1   | 1
   1 | 1 | 0 |  1  | 0  |  0   | 1
   1 | 1 | 1 |  1  | 0  |  0   | 1

4. Y = A⊕B⊕C implementation:
   First: X = A⊕B = A'·B + A·B'
   Then: Y = X⊕C = X'·C + X·C'

5. 2-to-1 MUX using NAND gates:
   Requires 4 NAND gates
   (S' generation, two AND operations, final OR)`
          }
        ]
      }
    ]
  },
  {
    id: 'summary',
    title: 'Chapter 14: Summary and Review',
    sections: [
      {
        id: 'sum-key-concepts',
        title: '14.1 Key Concepts Review',
        content: [
          {
            type: 'heading',
            data: 'Number Systems'
          },
          {
            type: 'list',
            data: [
              'Binary (base-2): fundamental to digital systems',
              'Hexadecimal (base-16): compact representation of binary',
              'Decimal (base-10): human-readable format',
              'Conversions between systems are essential skills'
            ]
          },
          {
            type: 'heading',
            data: 'Signed Number Representation'
          },
          {
            type: 'list',
            data: [
              'Sign-Magnitude: simple but has two zeros',
              'One\'s Complement: better but still two zeros',
              'Two\'s Complement: industry standard, solves dual-zero problem',
              'Excess: used in specialized applications like floating-point'
            ]
          },
          {
            type: 'heading',
            data: 'Boolean Algebra'
          },
          {
            type: 'list',
            data: [
              'Foundation of digital logic',
              'Three basic operations: AND, OR, NOT',
              'Important laws: De Morgan\'s, Distributive, Associative',
              'Used for circuit simplification and optimization'
            ]
          },
          {
            type: 'heading',
            data: 'Logic Gates'
          },
          {
            type: 'list',
            data: [
              'Basic gates: AND, OR, NOT',
              'Universal gates: NAND, NOR (can build any circuit)',
              'Derived gates: XOR, XNOR',
              'Building blocks of all digital circuits'
            ]
          },
          {
            type: 'heading',
            data: 'Applications'
          },
          {
            type: 'list',
            data: [
              'CPU design: ALUs, registers, control units',
              'Memory systems: RAM, cache, address decoding',
              'Communications: error detection, encryption',
              'Embedded systems: sensors, control, IoT'
            ]
          }
        ]
      },
      {
        id: 'sum-quick-reference',
        title: '14.2 Quick Reference Tables',
        content: [
          {
            type: 'heading',
            data: 'Gate Summary'
          },
          {
            type: 'table',
            data: {
              headers: ['Gate', 'Symbol', 'Expression', '1 When'],
              rows: [
                ['AND', '·', 'A·B', 'All inputs 1'],
                ['OR', '+', 'A+B', 'Any input 1'],
                ['NOT', '\'', 'A\'', 'Input 0'],
                ['NAND', '↑', '(A·B)\'', 'Not all inputs 1'],
                ['NOR', '↓', '(A+B)\'', 'All inputs 0'],
                ['XOR', '⊕', 'A⊕B', 'Inputs different'],
                ['XNOR', '⊙', '(A⊕B)\'', 'Inputs same']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Two\'s Complement Quick Reference'
          },
          {
            type: 'table',
            data: {
              headers: ['Bits', 'Range', 'Most Negative', 'Most Positive'],
              rows: [
                ['4', '-8 to +7', '1000', '0111'],
                ['8', '-128 to +127', '1000 0000', '0111 1111'],
                ['16', '-32,768 to +32,767', '1000...0000', '0111...1111'],
                ['32', '-2.1B to +2.1B', '1000...0000', '0111...1111']
              ]
            }
          },
          {
            type: 'heading',
            data: 'Boolean Algebra Laws'
          },
          {
            type: 'code',
            data: `Identity: A+0=A, A·1=A
Null: A+1=1, A·0=0
Idempotent: A+A=A, A·A=A
Complement: A+A'=1, A·A'=0
De Morgan's: (A+B)'=A'·B', (A·B)'=A'+B'
Absorption: A+A·B=A, A·(A+B)=A
Distributive: A·(B+C)=A·B+A·C`
          }
        ]
      },
      {
        id: 'sum-final-quiz',
        title: '14.3 Final Comprehensive Quiz',
        content: [
          {
            type: 'quiz',
            data: [
              {
                question: 'What is the hexadecimal representation of binary 10110111?',
                options: ['B7', 'C7', 'A7', 'D7'],
                correctAnswer: 0,
                explanation: '1011 = B, 0111 = 7, so 10110111 = B7'
              },
              {
                question: 'Which signed representation method is used in modern CPUs?',
                options: ['Sign-Magnitude', 'One\'s Complement', 'Two\'s Complement', 'Excess-128'],
                correctAnswer: 2,
                explanation: 'Two\'s complement is the standard in modern computing due to its single zero and simple arithmetic.'
              },
              {
                question: 'What is -1 in 8-bit two\'s complement?',
                options: ['1000 0001', '1111 1111', '1000 0000', '1111 1110'],
                correctAnswer: 1,
                explanation: '-1 is represented as all 1s (1111 1111) in two\'s complement.'
              },
              {
                question: 'Which gate is called universal because it can implement any Boolean function?',
                options: ['AND', 'OR', 'NAND', 'XOR'],
                correctAnswer: 2,
                explanation: 'NAND (and NOR) are universal gates - any logic function can be built using only NAND gates.'
              },
              {
                question: 'What does A ⊕ B ⊕ B simplify to?',
                options: ['0', '1', 'A', 'B'],
                correctAnswer: 2,
                explanation: 'A ⊕ B ⊕ B = A ⊕ (B ⊕ B) = A ⊕ 0 = A'
              },
              {
                question: 'In a half adder, what gate produces the Sum output?',
                options: ['AND', 'OR', 'XOR', 'NAND'],
                correctAnswer: 2,
                explanation: 'XOR gate produces the sum output in a half adder (Sum = A ⊕ B).'
              },
              {
                question: 'What is the range of an 8-bit unsigned integer?',
                options: ['-128 to +127', '0 to 255', '-255 to +255', '0 to 256'],
                correctAnswer: 1,
                explanation: '8-bit unsigned range is 0 to 2⁸-1 = 0 to 255.'
              },
              {
                question: 'De Morgan\'s theorem states that (A·B)\' equals:',
                options: ['A\' · B\'', 'A\' + B\'', 'A + B', '(A + B)\''],
                correctAnswer: 1,
                explanation: 'De Morgan: (A·B)\' = A\' + B\' (NAND equals OR of complements)'
              },
              {
                question: 'Which gate outputs 1 only when inputs are the same?',
                options: ['XOR', 'XNOR', 'AND', 'OR'],
                correctAnswer: 1,
                explanation: 'XNOR outputs 1 when inputs are equal (same), making it an equality detector.'
              },
              {
                question: 'In two\'s complement, what happens to represent a negative number?',
                options: ['Set MSB to 1', 'Invert all bits', 'Invert bits and add 1', 'Add 128'],
                correctAnswer: 2,
                explanation: 'Two\'s complement of a number is obtained by inverting all bits and adding 1.'
              }
            ]
          }
        ]
      }
    ]
  }
];
