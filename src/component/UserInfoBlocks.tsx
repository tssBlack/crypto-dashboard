import type { LucideIcon } from 'lucide-react';

type UserInfoBlocksProps = {
  title: string;
  icon: LucideIcon;
  value: number;
  upgrade: number;
};

function UserInfoBlocks({ title, icon: Icon, value, upgrade }: UserInfoBlocksProps) {
  return (
    <div className="p-4 border border-[#ffffff1a] rounded-xl gap-4 flex justify-between hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] bg-[#ffffff0d] transition-all duration-300">
      <div className="flex flex-col justify-start">
          <span className='text-[#94a3b8]'>{title}</span>
          <div className="flex flex-col">
            <span className='text-white'>{value}</span>
            <span className='text-[#1cca5b]'>↑ {upgrade}</span>
          </div>
      </div>
      <div className='h-fit bg-[#00bfff1a] p-2 rounded-xl'>
        <Icon size={24} className="text-[#00bfff]" />
      </div>
    </div>
  )
}

export default UserInfoBlocks;
