import { clients } from '@/data'
import Heading from './Heading'

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('')

const Clients = () => {
  return (
    <section className='py-20' id='clients'>
      <Heading text={'Clients I have'} subText={'worked with'} />
      <div className='mt-12 flex flex-wrap justify-center gap-4 md:gap-6'>
        {clients.map((client) => (
          <div
            key={client.name}
            className='group flex w-[calc(50%-0.5rem)] md:w-[calc(25%-1.125rem)] flex-col items-center justify-center gap-4 rounded-2xl border border-white/[0.1] px-4 py-8 text-center transition-colors duration-300 hover:border-purple/50'
            style={{
              background:
                'linear-gradient(135deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 70%, rgba(79,70,229,0.15) 100%)',
            }}
          >
            <div className='flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-white/[0.15] bg-black-200 md:h-20 md:w-20'>
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className='h-full w-full object-contain p-2'
                />
              ) : (
                <span className='text-lg font-bold text-purple md:text-xl'>
                  {getInitials(client.name)}
                </span>
              )}
            </div>
            <p className='text-sm font-medium text-white-100 md:text-base'>
              {client.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Clients
