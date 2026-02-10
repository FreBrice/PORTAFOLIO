import React from 'react'

export default function SectionTitle({title,subtitle, alignment = 'center'}) {
    const alignmentClasses = {
        left: 'text-left',
        center: 'text-center',
        right: 'text-right',
    };

  return (
    <div className={`mb-12 ${alignmentClasses[alignment]}`}>
        <h2 className='text-3xl md:text-4xl font-bold text-light'> 
            {title}
        </h2>
        {subtitle && (
            <p className='mt-4 text-lg text-gray-400 max-w-3xl mx-auto'>
                {subtitle}
            </p>
        )} 
        <div className={`h-1 w-20 bg-primary mt-4 ${
        alignment === 'center' ? 'mx-auto' : 
        alignment === 'right' ? 'ml-auto' : ''
      }`} />
    </div>
  );
};
